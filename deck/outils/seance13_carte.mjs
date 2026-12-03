// Séance 13 : le contour du monde et les 58 occupations par des démocraties
// de Pape (2005), Dying to Win, annexe II (1980 à 2003), pour la diapo
// « choisir selon Y ou selon X » (C13Selection.svelte).
// Dépendances hors du projet (ne pas les ajouter à package.json) :
//   mkdir /tmp/carte && cd /tmp/carte && npm i world-atlas@2 topojson-client@3 d3-geo@3
//   CARTE=/tmp/carte node outils/seance13_carte.mjs
// Écrit src/lib/data/seance13_carte.js. Chaque cas est placé au centre
// approximatif du territoire en cause, puis écarté de ses voisins pour que
// les points ne se recouvrent pas : positions approximatives.
import { createRequire } from 'module';
import fs from 'fs';
const req = createRequire(process.env.CARTE + '/');
const { feature } = req('topojson-client');
const d3 = req('d3-geo');
const monde = JSON.parse(fs.readFileSync(process.env.CARTE + '/node_modules/world-atlas/land-110m.json', 'utf8'));
const geom = feature(monde, monde.objects.land).features[0].geometry;
geom.coordinates = geom.coordinates.filter((poly) => Math.max(...poly[0].map((p) => p[1])) > -58);
const L = 1000, H = 470;
const proj = d3.geoNaturalEarth1().fitSize([L, H], geom);
const chemin = d3.geoPath(proj).digits(1)(geom);

// [n° de l'annexe, cas, latitude, longitude, campagne d'attentats-suicides]
const CAS = [
  [1, 'Chiites c. États-Unis, France, Israël (Liban)', 33.3, 35.4, 1],
  [2, 'Tamouls c. Sri Lanka', 9.0, 80.6, 1],
  [3, 'Palestiniens c. Israël', 31.9, 35.2, 1],
  [4, 'Sikhs c. Inde', 30.9, 75.5, 1],
  [5, 'Cachemiris c. Inde', 34.1, 74.8, 1],
  [6, 'Irak c. États-Unis', 33.3, 44.4, 1],
  [7, 'Tchétchènes c. Russie', 43.3, 45.7, 1],
  [8, 'Tribus des Chittagong Hill Tracts c. Bangladesh', 22.5, 92.2, 0],
  [9, 'Tripuris c. Inde', 23.8, 91.6, 0],
  [10, 'Assamais c. Inde', 26.2, 92.9, 0],
  [11, 'Nagas c. Inde', 26.1, 94.5, 0],
  [12, 'Moros c. Philippines', 7.5, 124.5, 0],
  [13, 'IRA c. Royaume-Uni', 54.6, -6.6, 0],
  [14, 'Malais musulmans c. Thaïlande', 6.5, 101.3, 0],
  [15, 'Kurdes c. Turquie', 38.0, 41.0, 1],
  [16, 'Autochtones d’Amazonie c. Brésil', -5.0, -63.0, 0],
  [17, 'Bodos c. Inde', 26.6, 91.0, 0],
  [18, 'Miskitos c. Nicaragua', 14.0, -83.8, 0],
  [19, 'Bougainville c. Papouasie-Nouvelle-Guinée', -6.2, 155.4, 0],
  [20, 'Igorots c. Philippines', 16.9, 121.0, 0],
  [21, 'Basques c. Espagne', 43.0, -2.6, 0],
  [22, 'Tyroliens du Sud c. Italie', 46.7, 11.4, 0],
  [23, 'Corses c. France', 42.1, 9.0, 0],
  [24, 'Basques c. France', 43.3, -1.2, 0],
  [25, 'Al-Qaïda c. États-Unis (péninsule arabique)', 24.0, 45.0, 1],
  [26, 'Autochtones c. Argentine', -24.0, -65.0, 0],
  [27, 'Autochtones des basses terres c. Bolivie', -15.0, -64.0, 0],
  [28, 'Haïtiens c. République dominicaine', 18.7, -70.2, 0],
  [29, 'Autochtones des hautes terres c. Équateur', -1.5, -78.6, 0],
  [30, 'Autochtones des basses terres c. Équateur', -1.0, -76.5, 0],
  [31, 'Mayas c. Guatemala', 15.5, -91.0, 0],
  [32, 'Garifunas c. Honduras', 15.8, -86.5, 0],
  [33, 'Autochtones c. Honduras', 14.5, -87.5, 0],
  [34, 'Sardes c. Italie', 40.1, 9.0, 0],
  [35, 'Baloutches c. Pakistan', 28.5, 65.5, 0],
  [36, 'Pachtounes c. Pakistan', 33.0, 70.5, 0],
  [37, 'Sindhis c. Pakistan', 26.0, 68.5, 0],
  [38, 'Autochtones des hautes terres c. Pérou', -13.5, -72.0, 0],
  [39, 'Autochtones des basses terres c. Pérou', -8.0, -75.0, 0],
  [40, 'Ingouches c. Russie', 43.2, 44.8, 0],
  [41, 'Iakoutes c. Russie', 63.0, 129.0, 0],
  [42, 'Honam (Jeolla) c. Corée du Sud', 35.2, 126.9, 0],
  [43, 'Hongrois c. Slovaquie', 48.0, 18.0, 0],
  [44, 'Catalans c. Espagne', 41.8, 1.5, 0],
  [45, 'Québécois c. Canada', 47.0, -71.5, 0],
  [46, 'Ashantis c. Ghana', 6.7, -1.6, 0],
  [47, 'Éwés c. Ghana', 6.6, 0.5, 0],
  [48, 'Mossi-Dagombas c. Ghana', 9.4, -0.8, 0],
  [49, 'Mizos c. Inde', 23.2, 92.8, 0],
  [50, 'Hindous c. Pakistan', 25.0, 69.5, 0],
  [51, 'Tatars c. Russie', 55.8, 49.1, 0],
  [52, 'Avars c. Russie', 42.5, 46.5, 0],
  [53, 'Lezguiens c. Russie', 41.7, 47.9, 0],
  [54, 'Bouriates c. Russie', 52.0, 108.0, 0],
  [55, 'Koumyks c. Russie', 43.3, 47.3, 0],
  [56, 'Touvains c. Russie', 51.7, 94.5, 0],
  [57, 'Tribus des collines du Nord c. Thaïlande', 19.0, 99.0, 0],
  [58, 'Autochtones c. États-Unis', 36.0, -109.0, 0]
];
if (CAS.length !== 58 || CAS.filter((c) => c[4]).length !== 9) throw new Error('58 cas, 9 campagnes attendus');

// Projeter, puis écarter les points voisins (ressorts vers la vraie position).
const pts = CAS.map(([n, nom, lat, lon, y]) => { const [x0, y0] = proj([lon, lat]); return { n, nom, y, x0, y0, x: x0, yy: y0 }; });
const MIN = 19;
for (let it = 0; it < 400; it++) {
  for (const a of pts) for (const b of pts) {
    if (a === b) continue;
    let dx = b.x - a.x, dy = b.yy - a.yy; let d = Math.hypot(dx, dy);
    if (d < MIN) { if (d < 0.01) { dx = (a.n - b.n) * 0.1; dy = 0.1; d = Math.hypot(dx, dy); } const f = (MIN - d) / 2 / d; a.x -= dx * f; a.yy -= dy * f; b.x += dx * f; b.yy += dy * f; }
  }
  for (const p of pts) { p.x += (p.x0 - p.x) * 0.02; p.yy += (p.y0 - p.yy) * 0.02; }
}
const ecart = Math.max(...pts.map((p) => Math.hypot(p.x - p.x0, p.yy - p.y0)));
const sortie = pts.map((p) => [Math.round(p.x), Math.round(p.yy), p.y, `${p.n}. ${p.nom}`]);
fs.writeFileSync(new URL('../src/lib/data/seance13_carte.js', import.meta.url),
  `/* Généré par outils/seance13_carte.mjs. Contour : Natural Earth (domaine public), via world-atlas.\n` +
  `   Projection Natural Earth, ${L} × ${H}. CAS : [x, y, campagne d'attentats-suicides, cas] : les 58\n` +
  `   occupations par des démocraties de Pape (2005), Dying to Win, annexe II. Positions approximatives.\n` +
  `   Ne pas modifier à la main. */\n` +
  `export const L = ${L};\nexport const H = ${H};\nexport const TERRE = ${JSON.stringify(chemin)};\n` +
  `export const CAS = ${JSON.stringify(sortie)};\n`);
console.log(sortie.length, 'cas,', sortie.filter((c) => c[2]).length, 'campagnes, écart max', ecart.toFixed(1), 'px');
