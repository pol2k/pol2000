#!/usr/bin/env node
// Browser test of the exported /vote/ page under `wrangler pages dev .` at the
// repository root (the published tree + functions/), with a fresh local D1.
//
//   (cd deck && npm run build && npm run exporter)
//   CHROMIUM=/usr/sbin/google-chrome-stable node deck/outils/vote/test/page.test.mjs [dossier-captures]
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const ICI = dirname(fileURLToPath(import.meta.url));
const RACINE = resolve(ICI, '../../../..');
const require = createRequire(join(RACINE, 'deck/package.json'));
const { chromium } = require('@playwright/test');

const CAPTURES = resolve(process.argv[2] || mkdtempSync(join(tmpdir(), 'vote-captures-')));
mkdirSync(CAPTURES, { recursive: true });
const ETAT = mkdtempSync(join(tmpdir(), 'pol2000-vote-page-'));
rmSync(ETAT, { recursive: true }); // dev.sh seeds the database when the folder is absent
const PORT = 8792;
const URL0 = `http://127.0.0.1:${PORT}`;

let journal = '';
const serveur = spawn(join(ICI, '..', 'dev.sh'), [], {
  cwd: RACINE, detached: true, stdio: ['ignore', 'pipe', 'pipe'],
  env: { ...process.env, PORT: String(PORT), ETAT, NO_COLOR: '1' }
});
serveur.stdout.on('data', (d) => (journal += d));
serveur.stderr.on('data', (d) => (journal += d));

async function pret() {
  for (let i = 0; i < 160; i++) {
    try { if ((await fetch(`${URL0}/api/vote/status`)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`dev server did not start\n${journal}`);
}
async function dernierCode(apres) {
  for (let i = 0; i < 40; i++) {
    const m = [...journal.matchAll(/\[vote:dev\] code (\d{6}) pour/g)].filter((x) => x.index >= apres);
    if (m.length) return m.at(-1)[1];
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('no code in the log');
}

let navigateur;
let code = 0;
try {
  await pret();
  navigateur = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
  const page = await navigateur.newPage({ viewport: { width: 1440, height: 1000 } });
  const erreursConsole = [];
  page.on('pageerror', (e) => erreursConsole.push(String(e)));

  await page.goto(`${URL0}/vote/`);
  await page.getByText('0 étudiant.e sur 5 a voté').waitFor();
  assert.ok(await page.getByText("La proposition est adoptée seulement si elle fait l'unanimité.").isVisible());
  assert.ok(await page.getByText(/Le vote ferme le/).isVisible());
  await page.screenshot({ path: join(CAPTURES, '1-ni.png'), fullPage: true });

  // unknown NI
  await page.fill('#ni', '999 999 999');
  await page.click('text=Recevoir un code');
  await page.getByText("Ce NI n'est pas sur la liste du cours. Écrivez à mail@mfoisy.com.").waitFor();

  // real NI → code
  const marque = journal.length;
  await page.fill('#ni', '100000003');
  await page.click('text=Recevoir un code');
  await page.getByText('e***@example.com').waitFor();
  assert.ok(await page.getByText(/courrier indésirable/).isVisible());
  await page.screenshot({ path: join(CAPTURES, '2-code.png'), fullPage: true });

  // wrong code, then the right one
  const bon = await dernierCode(marque);
  await page.fill('#code', String((Number(bon) + 1) % 1e6).padStart(6, '0'));
  await page.click('text=Valider le code');
  await page.getByText(/Code incorrect\. Il vous reste 4 essais\./).waitFor();
  await page.fill('#code', bon);
  await page.click('text=Valider le code');
  await page.getByText(/Acceptez-vous d'annuler l'examen 3/).waitFor();
  // « Non » opens the optional reason box; « Oui » hides it again.
  await page.click('label:has-text("Non")');
  await page.locator('.raison textarea').waitFor();
  await page.fill('.raison textarea', "Je préfère faire l'examen.");
  await page.screenshot({ path: join(CAPTURES, '3-non-raison.png'), fullPage: true });
  await page.click('label:has-text("Oui")');
  await page.locator('.raison textarea').waitFor({ state: 'detached' });
  await page.screenshot({ path: join(CAPTURES, '3-vote.png'), fullPage: true });
  await page.click('text=Enregistrer mon vote');
  await page.getByText('Merci, votre vote est enregistré.').waitFor();
  await page.getByText('1 étudiant.e sur 5 a voté').waitFor();
  await page.screenshot({ path: join(CAPTURES, '4-merci.png'), fullPage: true });

  // same student again: refused at the first step
  await page.goto(`${URL0}/vote/`);
  await page.fill('#ni', '100000003');
  await page.click('text=Recevoir un code');
  await page.getByText('Vous avez déjà voté. Un seul vote par personne.').waitFor();

  // code expires between verify and cast: back to the code step, not a dead end
  const m2 = journal.length;
  await page.goto(`${URL0}/vote/`);
  await page.fill('#ni', '100000004');
  await page.click('text=Recevoir un code');
  await page.getByText('s***@example.com').waitFor();
  const c2 = await dernierCode(m2);
  await page.fill('#code', c2);
  await page.click('text=Valider le code');
  await page.getByText(/Acceptez-vous/).waitFor();
  execFileSync(join(RACINE, 'deck/node_modules/.bin/wrangler'), ['d1', 'execute', 'pol2000-vote', '-c', join(ICI, '..', 'wrangler.toml'),
    '--local', '--persist-to', ETAT, '--command', "UPDATE voters SET code_expires = 1 WHERE email LIKE 'samuel.%'"], { cwd: RACINE, stdio: 'ignore' });
  await page.click('label:has-text("Non")');
  await page.click('text=Enregistrer mon vote');
  await page.getByText('Ce code a expiré. Demandez-en un nouveau.').waitFor();
  assert.ok(await page.getByText('Recevoir un autre code').isVisible(), 'no way forward after an expired code');

  // phone width
  const tel = await navigateur.newPage({ viewport: { width: 390, height: 844 } });
  await tel.goto(`${URL0}/vote/`);
  await tel.getByText(/sur 5\s+a voté/).waitFor();
  const deborde = await tel.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  assert.equal(deborde, false, 'horizontal overflow at 390 px');
  await tel.screenshot({ path: join(CAPTURES, '5-telephone.png'), fullPage: true });

  // the rest of the site still serves from the same tree
  const accueil = await navigateur.newPage();
  await accueil.goto(`${URL0}/`);
  assert.match(await accueil.title(), /POL-2000/);
  // The vote is the first thing on the home page (his decision, 2026-12-05), with the live count.
  await accueil.locator('#vote').waitFor();
  const premier = await accueil.evaluate(() => document.querySelector('main > *')?.querySelector('#vote') !== null);
  assert.equal(premier, true, 'the vote is not the first block of the home page');
  await accueil.getByText(/sur 5\s+a voté/).waitFor();
  await accueil.screenshot({ path: join(CAPTURES, '6-accueil.png') });

  assert.deepEqual(erreursConsole, []);
  console.log(`page test ok · captures: ${CAPTURES}`);
} catch (e) {
  code = 1;
  console.error(e);
  console.error(journal.slice(-2000));
} finally {
  await navigateur?.close();
  try { process.kill(-serveur.pid, 'SIGTERM'); } catch {}
  await new Promise((r) => setTimeout(r, 1000));
  rmSync(ETAT, { recursive: true, force: true });
  process.exit(code);
}
