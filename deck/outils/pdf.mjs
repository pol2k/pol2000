// Une diapo = une page : chaque diapo est avancée au clavier jusqu'à son
// dernier temps (brancherTemps), puis photographiée. Les animations sont
// coupées (CSS et Web Animations) pour que la photo montre l'état final.
// Les images JPEG vont dans <dossier>; outils/pdf.sh les relie en un PDF.
//
// Usage: CHROMIUM=/usr/sbin/google-chrome-stable node outils/pdf.mjs <url du deck> <dossier>
import { chromium } from '@playwright/test';
import fs from 'fs';

const [, , url, dossier] = process.argv;
fs.mkdirSync(dossier, { recursive: true });
const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
// Les transitions Svelte passent par element.animate : durée et délai à zéro.
await p.addInitScript(() => {
  const anime = Element.prototype.animate;
  Element.prototype.animate = function (k, o) {
    const opts = typeof o === 'number' ? { duration: 0 } : { ...(o || {}), duration: 0, delay: 0, endDelay: 0 };
    return anime.call(this, k, opts);
  };
});
// Pas de site en direct dans le PDF (Site.svelte) : on bloque tout ce qui
// n'est pas le serveur local, et on garde la capture d'écran du site.
const hote = new URL(url).host;
await p.route('**/*', (r) => (new URL(r.request().url()).host === hote ? r.continue() : r.abort()));
await p.goto(url, { waitUntil: 'networkidle' });
await p.addStyleTag({ content: '.cadre iframe{display:none!important}.cadre img.cache{opacity:1!important}' });
await p.addStyleTag({ content: '*,*::before,*::after{animation-duration:1ms!important;animation-delay:0s!important;transition-duration:1ms!important;transition-delay:0s!important;scroll-behavior:auto!important}' });
await p.waitForTimeout(500);

// Le focus reste sur la page et rien ne défile à l'horizontale.
const recaler = () => p.evaluate(() => {
  document.activeElement?.blur?.();
  window.scrollTo(0, window.scrollY);
  document.scrollingElement.scrollLeft = 0;
  document.querySelectorAll('.deck, .diapo, .diapo-in').forEach((el) => { el.scrollLeft = 0; });
});
const ouSuisJe = () => p.evaluate(() => { const d = document.querySelector('.deck'); return Math.round(d.scrollTop / d.clientHeight); });
const total = await p.evaluate(() => document.querySelectorAll('.diapo').length);
for (let i = 0; i < total; i++) {
  await p.evaluate((n) => { const d = document.querySelector('.deck'); d.scrollTo({ top: n * d.clientHeight, behavior: 'instant' }); }, i);
  await p.waitForTimeout(400);
  await recaler();
  let photo = await p.screenshot({ type: 'jpeg', quality: 82 });
  for (let k = 0; k < 80; k++) {
    await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(220);
    if ((await ouSuisJe()) !== i) break;
    await recaler();
    photo = await p.screenshot({ type: 'jpeg', quality: 82 });
  }
  fs.writeFileSync(`${dossier}/${String(i + 1).padStart(3, '0')}.jpg`, photo);
}
await b.close();
console.log(`${total} diapos → ${dossier}`);
