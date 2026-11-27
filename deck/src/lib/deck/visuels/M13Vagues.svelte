<script>
  /**
   * Une piste contre la simultanéité, dans la base du travail final : la CES
   * 2025 interroge les mêmes personnes deux fois. Mesurer X pendant la
   * campagne et Y après l'élection : Y, mesuré plus tard, n'a pas pu agir
   * sur X tel qu'on l'a mesuré.
   *
   *   0  la ligne du temps : le sondage de campagne (24 mars au 27 avril
   *      2025, 20 180 personnes), l'élection (28 avril), le sondage
   *      postélectoral (29 avril au 13 mai, 14 075 des mêmes personnes);
   *   1  X dans la première vague, Y dans la seconde : la flèche du temps
   *      va de X vers Y; la flèche de Y vers X est barrée;
   *   2  la limite : l'ordre dans le temps aide, sans tout régler.
   *
   * Dates et effectifs : le fichier CES 2025 (vérifiés le 21 octobre 2026,
   * voir bd memories ces-2025-two-waves).
   */
  import { brancherTemps } from '../temps.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 2, lire: () => e, ecrire: (v) => (e = v) });
  });

  // l'axe : du 20 mars au 17 mai 2025
  const J0 = Date.UTC(2025, 2, 20), J1 = Date.UTC(2025, 4, 17);
  const G = 80, D = 1320;
  const jx = (m, j) => G + ((Date.UTC(2025, m - 1, j) - J0) / (J1 - J0)) * (D - G);
  const CAMP = { x1: jx(3, 24), x2: jx(4, 27) };
  const POST = { x1: jx(4, 29), x2: jx(5, 13) };
  const ELEC = jx(4, 28);
  const LEG = [
    'La CES 2025 interroge les mêmes personnes deux fois : pendant la campagne, puis après l’élection.',
    'X mesuré pendant la campagne, Y après l’élection : Y, mesuré plus tard, n’a pas pu agir sur X tel qu’on l’a mesuré.',
    'L’ordre dans le temps aide, sans tout régler : Y, avant la campagne, a pu agir sur X.'
  ];
</script>

<div class="visuel m13v" bind:this={hote}>
  <svg viewBox="0 0 1400 520" role="img" aria-label="Ligne du temps de la CES 2025 : sondage de campagne du 24 mars au 27 avril 2025, 20 180 personnes; élection le 28 avril; sondage postélectoral du 29 avril au 13 mai, 14 075 des mêmes personnes.">
    <defs>
      <marker id="m13v-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="pt-b" /></marker>
      <marker id="m13v-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="pt-g" /></marker>
    </defs>
    <!-- les deux vagues -->
    <rect x={CAMP.x1} y="180" width={CAMP.x2 - CAMP.x1} height="90" class="vague" />
    <text x={(CAMP.x1 + CAMP.x2) / 2} y="214" class="nom">Sondage de campagne</text>
    <text x={(CAMP.x1 + CAMP.x2) / 2} y="252" class="n">20 180 personnes</text>
    <rect x={POST.x1} y="180" width={POST.x2 - POST.x1} height="90" class="vague" />
    <text x={(POST.x1 + POST.x2) / 2} y="214" class="nom">Postélectoral</text>
    <text x={(POST.x1 + POST.x2) / 2} y="252" class="n">14 075 des mêmes</text>

    <line x1={ELEC} y1="150" x2={ELEC} y2="300" class="elec" />
    <text x={ELEC} y="136" class="eti-e">élection, 28 avril</text>

    <line x1={G} y1="320" x2={D} y2="320" class="axe" />
    {#each [[3, 24, '24 mars'], [4, 27, '27 avril'], [5, 13, '13 mai']] as [m, j, t] (t)}
      <line x1={jx(m, j)} y1="312" x2={jx(m, j)} y2="328" class="axe" />
      <text x={jx(m, j)} y="358" class="t">{t}</text>
    {/each}
    <text x={G} y="300" class="t debut">2025</text>

    <!-- X, puis Y -->
    <g class="xy" class:vu={e >= 1}>
      <rect x={(CAMP.x1 + CAMP.x2) / 2 - 60} y="400" width="120" height="76" class="bx" />
      <text x={(CAMP.x1 + CAMP.x2) / 2} y="451" class="lx">X</text>
      <rect x={(POST.x1 + POST.x2) / 2 - 60} y="400" width="120" height="76" class="by" />
      <text x={(POST.x1 + POST.x2) / 2} y="451" class="lx">Y</text>
      <path d="M {(CAMP.x1 + CAMP.x2) / 2 + 70} 424 L {(POST.x1 + POST.x2) / 2 - 70} 424" class="temps" marker-end="url(#m13v-p)" />
      <path d="M {(POST.x1 + POST.x2) / 2 - 70} 456 L {(CAMP.x1 + CAMP.x2) / 2 + 70} 456" class="retour" marker-end="url(#m13v-g)" />
      <path d="M {(CAMP.x1 + POST.x2) / 2 + 40} 438 l 28 36 m 0 -36 l -28 36" class="barre" />
    </g>
    <g class="limite" class:vu={e >= 2}>
      <path d="M {G + 30} 456 L {(CAMP.x1 + CAMP.x2) / 2 - 70} 438" class="avant" marker-end="url(#m13v-g)" />
      <text x={G + 20} y="500" class="eti-l">Y avant la campagne</text>
    </g>
  </svg>
  <p class="legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="cap">Étude électorale canadienne 2025 · dates de collecte et nombre de répondant.e.s de chaque vague</p>
</div>

<style>
  .m13v { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 52vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .vague { fill: var(--dk-fond-2); stroke: var(--dk-encre); stroke-width: 4; }
  .nom { font-size: 26px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .n { font-size: 24px; text-anchor: middle; fill: var(--dk-gris); }
  .elec { stroke: var(--dk-accent); stroke-width: 5; }
  .eti-e { font-size: 24px; font-weight: 700; fill: var(--dk-accent); text-anchor: middle; }
  .axe { stroke: var(--dk-encre); stroke-width: 3; }
  .t { font-size: 22px; text-anchor: middle; fill: var(--dk-encre); }
  .t.debut { text-anchor: start; font-weight: 700; }
  .xy, .limite { opacity: 0; transition: opacity 0.5s; }
  .xy.vu, .limite.vu { opacity: 1; }
  .bx, .by { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 4; }
  .bx { stroke: #2f6db5; }
  .lx { font-size: 38px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .temps { fill: none; stroke: #2f6db5; stroke-width: 6; }
  .pt-b { fill: #2f6db5; }
  .retour { fill: none; stroke: var(--dk-gris-2); stroke-width: 4; stroke-dasharray: 10 8; }
  .pt-g { fill: var(--dk-gris-2); }
  .barre { fill: none; stroke: var(--dk-accent); stroke-width: 7; }
  .avant { fill: none; stroke: var(--dk-gris-2); stroke-width: 4; stroke-dasharray: 10 8; }
  .eti-l { font-size: 22px; font-weight: 700; fill: var(--dk-gris); }
  .legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
  @media (prefers-reduced-motion: reduce) { .xy, .limite { transition: none; } }
</style>
