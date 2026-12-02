<script>
  /**
   * Une vraie expérience de terrain : Gerber, Green et Larimer (2008),
   * « Social Pressure and Voter Turnout: Evidence from a Large-Scale Field
   * Experiment », American Political Science Review 102(1) : 33-48.
   * Michigan, avant la primaire d'août 2006 : 180 002 ménages; le hasard
   * en place 99 999 dans le groupe sans lettre et environ 20 000 dans
   * chacune des quatre lettres, postées 11 jours avant le vote.
   *
   *   0  un tas de maisons : 180 002 ménages du Michigan;
   *   1  une pièce, « au hasard » : les maisons se rangent en cinq colonnes
   *      (la colonne sans lettre est cinq fois plus grosse);
   *   2  les quatre lettres, en cartes au-dessus de leur colonne, de plus en
   *      plus insistantes; la colonne de gauche reçoit « Aucune lettre »;
   *   3  la participation à la primaire, en barres partant de 0 % :
   *      29,7 %, 31,5 %, 32,2 %, 34,5 %, 37,8 % (tableau 2 de l'article);
   *   4  une accolade rouge entre « Aucune lettre » et « Vos voisins » :
   *      + 8,1 points.
   *
   * Les 36 maisons sont schématiques : 20 sans lettre, 4 par lettre, soit
   * le rapport réel (environ 100 000 contre 20 000). Leur place dans le tas
   * est fixée à la main (aucun hasard dans le dessin).
   * Échelle des barres : 1 point de pourcentage = 7.
   */
  import { brancherTemps } from '../temps.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 4, lire: () => e, ecrire: (v) => (e = v) });
  });

  const LEG = [
    '180 002 ménages du Michigan, avant une élection primaire.',
    'Le hasard décide quel ménage reçoit quelle lettre, ou aucune.',
    'Quatre lettres, de plus en plus insistantes. Les deux dernières montrent qui a voté, et promettent une liste à jour après l’élection.',
    'Participation à l’élection : de 29,7 % à 37,8 %.',
    'Montrer le vote des voisins : + 8,1 points. Comme le hasard a formé les groupes, c’est un effet de la lettre.'
  ];

  // Gerber, Green et Larimer (2008), tableau 2
  const GROUPES = [
    { nom: 'Aucune lettre', gist: ['Le groupe', 'de contrôle'], n: '99 999', taux: 29.7, cl: 'temoin' },
    { nom: 'Le devoir', gist: ['« Votez, c’est', 'votre devoir. »'], n: '≈ 20 000', taux: 31.5, cl: '' },
    { nom: 'On vous étudie', gist: ['Des chercheurs', 'vérifieront si', 'vous votez.'], n: '≈ 20 000', taux: 32.2, cl: '' },
    { nom: 'Votre ménage', gist: ['La liste de qui', 'a voté chez vous'], n: '≈ 20 000', taux: 34.5, cl: '' },
    { nom: 'Vos voisins', gist: ['La liste de qui', 'a voté sur', 'votre rue'], n: '≈ 20 000', taux: 37.8, cl: 'rouge' }
  ];
  const CX = [215, 455, 695, 935, 1175]; // centre de chaque colonne
  const BASE = 500; // ligne du 0 %
  const U = 7; // 1 point de pourcentage = 7
  const LB = 120; // largeur d'une barre
  const LC = 224; // largeur d'une carte
  const fr = (v) => String(v).replace('.', ',');

  // groupe de chaque maison dans le tas (0 : aucune lettre) : 20 + 4 × 4
  const GROUPE = [
    0, 2, 0, 0, 4, 0,
    1, 0, 0, 3, 0, 0,
    0, 4, 0, 2, 0, 1,
    0, 0, 3, 0, 0, 4,
    2, 0, 1, 0, 0, 3,
    0, 4, 0, 2, 1, 3
  ];
  const MAISONS = GROUPE.map((g, i) => {
    const k = GROUPE.slice(0, i).filter((x) => x === g).length; // rang dans son groupe
    const x1 = g === 0 ? CX[0] + [-78, -26, 26, 78][k % 4] : CX[g] + (k % 2 ? 26 : -26);
    const y1 = g === 0 ? 280 + Math.floor(k / 4) * 50 : 430 + Math.floor(k / 2) * 50;
    return { x0: 550 + (i % 6) * 60, y0: 220 + Math.floor(i / 6) * 50, x1, y1, d: (i % 12) * 0.05 };
  });

  const haut = (t) => BASE - t * U; // y du sommet d'une barre
  const YT = haut(29.7); // niveau du groupe sans lettre
  const YV = haut(37.8); // niveau de « Vos voisins »
  const XA = CX[4] + LB / 2 + 20; // x de l'accolade
</script>

<div class="visuel c13g" bind:this={hote}>
  <svg viewBox="0 0 1400 580" role="img" aria-label="Une expérience au Michigan avant la primaire d’août 2006. Le hasard répartit 180 002 ménages : 99 999 ne reçoivent aucune lettre, environ 20 000 reçoivent chacune de quatre lettres de plus en plus insistantes. Participation : aucune lettre 29,7&#8239;%, devoir civique 31,5&#8239;%, on vous étudie 32,2&#8239;%, votre ménage 34,5&#8239;%, vos voisins 37,8&#8239;%. Montrer le vote des voisins ajoute 8,1 points.">
    <!-- en-tête -->
    <text x="700" y="60" class="c13g-tete" class:c13g-fondu={e >= 2}>Michigan, primaire d’août 2006</text>

    <!-- la pièce -->
    <g class="c13g-piece" class:c13g-vu={e === 1} transform="translate(700 125)">
      <g class="c13g-tourne"><circle r="34" /><text y="10">?</text></g>
      <text x="52" y="8" class="c13g-hasard">au hasard</text>
    </g>

    <!-- les maisons -->
    {#each MAISONS as m, i (i)}
      <g class="c13g-maison" class:c13g-fondu={e >= 3}
        style="transform: translate({e >= 1 ? m.x1 : m.x0}px, {e >= 1 ? m.y1 : m.y0}px); transition-delay: {m.d}s, 0s">
        <path d="M -18 -22 L 0 -38 L 18 -22 Z M -14 -22 L 14 -22 L 14 0 L -14 0 Z" />
        <rect x="-4" y="-12" width="8" height="12" class="c13g-porte" />
      </g>
    {/each}
    <text x="700" y="530" class="c13g-total" class:c13g-fondu={e >= 1}>180 002 ménages</text>

    <!-- les effectifs, sous chaque colonne -->
    <g class="c13g-n" class:c13g-vu={e >= 1}>
      {#each GROUPES as g, k (g.nom)}
        <text x={CX[k]} y="536">{g.n}</text>
      {/each}
    </g>

    <!-- les lettres -->
    <g class="c13g-lettres" class:c13g-vu={e >= 2}>
      {#each GROUPES as g, k (g.nom)}
        <rect x={CX[k] - LC / 2} y="36" width={LC} height="146" class="c13g-carte c13g-{g.cl}" />
        {#if k > 0}
          <g transform="translate({CX[k]} 36)" class="c13g-env c13g-{g.cl}">
            <rect x="-24" y="-16" width="48" height="32" />
            <path d="M -24 -16 L 0 4 L 24 -16" />
          </g>
        {/if}
        <text x={CX[k]} y="84" class="c13g-nom c13g-{g.cl}">{g.nom}</text>
        {#each g.gist as l, j (j)}
          <text x={CX[k]} y={114 + j * 23} class="c13g-gist">{l}</text>
        {/each}
      {/each}
    </g>

    <!-- la participation -->
    <g class="c13g-axe" class:c13g-vu={e >= 3}>
      <line x1="90" y1={BASE} x2="1300" y2={BASE} class="c13g-base" />
      <line x1="90" y1={BASE} x2="90" y2={haut(40)} class="c13g-base" />
      {#each [0, 10, 20, 30, 40] as t (t)}
        <line x1="82" y1={haut(t)} x2="90" y2={haut(t)} class="c13g-base" />
        <text x="76" y={haut(t) + 7} class="c13g-tick">{t}&#8239;%</text>
      {/each}
    </g>
    {#each GROUPES as g, k (g.nom)}
      <g class="c13g-col" class:c13g-pale={e >= 4 && k > 0 && k < 4}>
        <rect x={CX[k] - LB / 2} y={haut(g.taux)} width={LB} height={g.taux * U}
          class="c13g-barre c13g-{g.cl}" class:c13g-pousse={e >= 3} style="transition-delay: {k * 0.12}s" />
        <text x={CX[k]} y={haut(g.taux) - 12} class="c13g-val c13g-{g.cl}" class:c13g-vu={e >= 3}>{fr(g.taux)}&#8239;%</text>
      </g>
    {/each}

    <!-- l'écart -->
    <g class="c13g-ecart" class:c13g-vu={e >= 4}>
      <line x1={CX[0] + LB / 2} y1={YT} x2={XA} y2={YT} class="c13g-repere" />
      <path d="M {XA - 10} {YT} L {XA} {YT} L {XA} {YV} L {XA - 10} {YV}" class="c13g-acc" />
      <text x={XA + 16} y={(YT + YV) / 2 - 4} class="c13g-eff">+&#8239;8,1</text>
      <text x={XA + 16} y={(YT + YV) / 2 + 26} class="c13g-eff">points</text>
    </g>
  </svg>
  <p class="c13g-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="c13g-cap">Gerber, Green et Larimer (2008), American Political Science Review · tableau 2</p>
</div>

<style>
  .c13g { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 60vh; overflow: visible; }
  text { font-family: var(--dk-mono); }

  .c13g-tete { font-size: 30px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); transition: opacity 0.4s; }
  .c13g-total { font-size: 24px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); transition: opacity 0.4s; }

  .c13g-piece { opacity: 0; transition: opacity 0.4s; }
  .c13g-piece circle { fill: var(--dk-accent); }
  .c13g-piece text { fill: white; font-size: 30px; font-weight: 700; text-anchor: middle; }
  .c13g-piece .c13g-hasard { fill: var(--dk-accent); font-size: 22px; text-anchor: start; }
  .c13g-piece.c13g-vu .c13g-tourne { animation: c13g-tourne 0.5s linear 3; }
  @keyframes c13g-tourne { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(0.05); } }

  .c13g-maison { transition: transform 1.2s ease-in-out, opacity 0.4s; }
  .c13g-maison path { fill: var(--dk-encre); }
  .c13g-porte { fill: var(--dk-fond); }

  .c13g-n text { font-size: 20px; text-anchor: middle; fill: var(--dk-gris); }

  .c13g-carte { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 3; }
  .c13g-carte.c13g-temoin { stroke: var(--dk-gris-2); stroke-dasharray: 10 7; }
  .c13g-carte.c13g-rouge { stroke: var(--dk-accent); stroke-width: 4; }
  .c13g-env rect, .c13g-env path { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 3; stroke-linejoin: miter; }
  .c13g-env.c13g-rouge rect, .c13g-env.c13g-rouge path { stroke: var(--dk-accent); }
  .c13g-nom { font-size: 22px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .c13g-nom.c13g-temoin { fill: var(--dk-gris); }
  .c13g-nom.c13g-rouge { fill: var(--dk-accent); }
  .c13g-gist { font-size: 20px; text-anchor: middle; fill: var(--dk-gris); }

  .c13g-base { stroke: var(--dk-encre); stroke-width: 2; }
  .c13g-tick { font-size: 20px; text-anchor: end; fill: var(--dk-gris); }

  .c13g-col { transition: opacity 0.4s; }
  .c13g-col.c13g-pale { opacity: 0.3; }
  .c13g-barre { fill: var(--dk-encre); transform: scaleY(0); transform-box: fill-box; transform-origin: 50% 100%; transition: transform 0.8s ease-out; }
  .c13g-barre.c13g-pousse { transform: scaleY(1); }
  .c13g-barre.c13g-temoin { fill: var(--dk-gris-2); }
  .c13g-barre.c13g-rouge { fill: var(--dk-accent); }
  .c13g-val { font-size: 28px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); opacity: 0; transition: opacity 0.4s 0.8s; }
  .c13g-val.c13g-temoin { fill: var(--dk-gris); }
  .c13g-val.c13g-rouge { fill: var(--dk-accent); }

  .c13g-repere { stroke: var(--dk-accent); stroke-width: 3; stroke-dasharray: 10 7; }
  .c13g-acc { fill: none; stroke: var(--dk-accent); stroke-width: 4; stroke-linejoin: miter; }
  .c13g-eff { font-size: 26px; font-weight: 700; fill: var(--dk-accent); }

  .c13g-n, .c13g-lettres, .c13g-axe, .c13g-ecart { opacity: 0; transition: opacity 0.5s; }
  .c13g-n.c13g-vu { transition-delay: 1.2s; }
  .c13g-vu { opacity: 1; }
  .c13g-fondu { opacity: 0; }

  .c13g-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .c13g-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13g-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }

  @media (prefers-reduced-motion: reduce) {
    .c13g-piece.c13g-vu .c13g-tourne { animation: none; }
    .c13g-maison, .c13g-barre, .c13g-val, .c13g-col, .c13g-tete, .c13g-total,
    .c13g-piece, .c13g-n, .c13g-lettres, .c13g-axe, .c13g-ecart { transition: none; }
  }
</style>
