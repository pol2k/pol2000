// Séance 13 : le contour du monde et des cas fictifs pour la diapo
// « choisir selon Y ou selon X » (C13Selection.svelte).
// Dépendances hors du projet (ne pas les ajouter à package.json) :
//   mkdir /tmp/carte && cd /tmp/carte && npm i world-atlas@2 topojson-client@3 d3-geo@3
//   CARTE=/tmp/carte node outils/seance13_carte.mjs
// Écrit src/lib/data/seance13_carte.js. Les cas sont fictifs et déterministes.
import { createRequire } from 'module';
import fs from 'fs';
const req = createRequire(process.env.CARTE + '/');
const { feature } = req('topojson-client');
const d3 = req('d3-geo');
const monde = JSON.parse(fs.readFileSync(process.env.CARTE + '/node_modules/world-atlas/land-110m.json', 'utf8'));
const terre = feature(monde, monde.objects.land);
// Sans l'Antarctique.
const geom = terre.features[0].geometry;
geom.coordinates = geom.coordinates.filter((poly) => Math.max(...poly[0].map((p) => p[1])) > -58);
const L = 1000, H = 470;
const proj = d3.geoNaturalEarth1().fitSize([L, H], geom);
const chemin = d3.geoPath(proj).digits(1)(geom);

// Des cas fictifs, tirés par un générateur déterministe.
let g = 20261203;
const alea = () => ((g = (g * 1103515245 + 12345) % 2147483648) / 2147483648);
const pts = [];
let essais = 0;
while (pts.length < 40 && essais++ < 100000) {
  const lon = -130 + alea() * 280, lat = -38 + alea() * 96;
  if (!d3.geoContains(geom, [lon, lat])) continue;
  const [x, y] = proj([lon, lat]);
  if (pts.some((p) => Math.hypot(p[0] - x, p[1] - y) < 42)) continue;
  pts.push([Math.round(x), Math.round(y)]);
}
// 8 cas sur 40 ont un attentat (un sur cinq, répartis).
const cas = pts.map((p, i) => [p[0], p[1], i % 5 === 2 ? 1 : 0]);
fs.writeFileSync(new URL('../src/lib/data/seance13_carte.js', import.meta.url),
  `/* Généré par outils/seance13_carte.mjs. Contour : Natural Earth (domaine public), via world-atlas.\n` +
  `   Projection Natural Earth, ${L} × ${H}. CAS : [x, y, attentat], fictifs. Ne pas modifier à la main. */\n` +
  `export const L = ${L};\nexport const H = ${H};\nexport const TERRE = ${JSON.stringify(chemin)};\n` +
  `export const CAS = ${JSON.stringify(cas)};\n`);
console.log(pts.length, 'cas,', cas.filter((c) => c[2]).length, 'avec attentat,', chemin.length, 'caractères');
