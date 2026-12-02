<script>
  /**
   * La régression par discontinuité (Arel-Bundock 2021, ch. 13,
   * p. 205-208) : on compare les personnes candidates qui ont gagné de
   * justesse à celles qui ont perdu de justesse. Près du seuil, elles se
   * ressemblent : qui gagne tient presque du hasard.
   *
   *   0  le nuage : chaque point est une personne candidate; en abscisse,
   *      la marge de victoire (de -20 à +20 points), en ordonnée,
   *      l'enrichissement après l'élection (sans unité). Cercles vides :
   *      perdu; pleins : gagné;
   *   1  le problème : comparer tous les gagnants à tous les perdants (deux
   *      zones, deux moyennes en pointillé). L'écart mélange l'effet de la
   *      victoire et la compétence;
   *   2  la bande de -2 à +2 points : le reste du nuage pâlit;
   *   3  une droite de chaque côté, et le saut au seuil en rouge : l'effet
   *      de la victoire;
   *   4  l'exemple réel, en mots seulement : Fisman, Schulz et Vig (2014),
   *      en Inde, les élus de justesse s'enrichissent plus vite que les
   *      battus de justesse.
   *
   * ILLUSTRATION FICTIVE : le livre ne donne aucun chiffre pour cette
   * étude. Les 60 points sont calculés par une formule fixe (tendance 0,08
   * par point de marge, saut de 1,8 au seuil, bruit tiré d'un sinus) : aucun
   * hasard, le dessin est le même à chaque chargement. Les deux droites sont
   * des moindres carrés calculés ici, sur les points de chaque côté.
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
    'Chaque point : une personne candidate. À droite de 0, elle a gagné.',
    'Comparer tous les gagnants à tous les perdants ? Les gagnants sont souvent plus compétents.',
    'Gagner ou perdre par 1 point, c’est presque du hasard.',
    'Le saut au seuil, c’est l’effet de la victoire.',
    'Exemple réel : en Inde, les politiciens élus de justesse s’enrichissent plus vite que ceux battus de justesse.'
  ];

  // le cadre : marge de -20 à +20 (30 par point), enrichissement de 0 à 8 (60 par unité)
  const X = (m) => 740 + m * 30;
  const Y = (v) => 520 - v * 60;

  // 60 points fictifs, formule fixe
  const frac = (x) => x - Math.floor(x);
  const PTS = Array.from({ length: 60 }, (_, i) => {
    const m = -20 + ((i + 0.5) * 40) / 60 + 0.15 * Math.sin(i * 7.3);
    const bruit = (frac(Math.sin(i * 12.9898 + 2.3) * 43758.5453) - 0.5) * 1.8;
    const v = 3 + 0.08 * m + (m > 0 ? 1.8 : 0) + bruit;
    return { m, v, gagne: m > 0, pres: Math.abs(m) <= 2 };
  });

  // moindres carrés, de chaque côté du seuil
  function mco(p) {
    const n = p.length;
    const mx = p.reduce((s, q) => s + q.m, 0) / n;
    const my = p.reduce((s, q) => s + q.v, 0) / n;
    const b = p.reduce((s, q) => s + (q.m - mx) * (q.v - my), 0) / p.reduce((s, q) => s + (q.m - mx) ** 2, 0);
    return { a: my - b * mx, b, moy: my };
  }
  const G = mco(PTS.filter((p) => !p.gagne));
  const D = mco(PTS.filter((p) => p.gagne));
</script>

<div class="visuel c13s" bind:this={hote}>
  <svg viewBox="0 0 1400 620" role="img" aria-label="Illustration fictive. Un nuage de points&#8239;: la marge de victoire de chaque personne candidate, de moins 20 à plus 20 points, et son enrichissement après l’élection. Comparer tous les gagnants à tous les perdants mélange l’effet de la victoire et la compétence. Près du seuil de 0, gagner ou perdre tient presque du hasard. Une droite de chaque côté du seuil&#8239;: le saut entre les deux est l’effet de la victoire.">
    <!-- temps 1 : les deux groupes -->
    <g class="c13s-groupes" class:c13s-vu={e === 1}>
      <rect x="140" y="40" width="600" height="480" class="c13s-zone" />
      <rect x="740" y="40" width="600" height="480" class="c13s-zone c13s-zr" />
      <text x="440" y="80" class="c13s-zt">tous les perdants</text>
      <text x="1040" y="80" class="c13s-zt">tous les gagnants</text>
      <line x1="140" y1={Y(G.moy)} x2="740" y2={Y(G.moy)} class="c13s-moy" />
      <line x1="740" y1={Y(D.moy)} x2="1340" y2={Y(D.moy)} class="c13s-moy" />
      <text x="150" y={Y(G.moy) - 12} class="c13s-ml">moyenne</text>
      <text x="1330" y={Y(D.moy) - 12} class="c13s-ml c13s-fin">moyenne</text>
    </g>

    <!-- temps 2 : la bande autour du seuil -->
    <g class="c13s-bande" class:c13s-vu={e >= 2}>
      <rect x={X(-2)} y="40" width={X(2) - X(-2)} height="480" />
      <text x={X(2) + 10} y="72" class="c13s-bt">±&#8239;2 points</text>
    </g>

    <!-- les axes et le seuil -->
    <line x1="140" y1="520" x2="1340" y2="520" class="c13s-axe" />
    <line x1="140" y1="40" x2="140" y2="520" class="c13s-axe" />
    {#each [-20, -10, 0, 10, 20] as t (t)}
      <line x1={X(t)} y1="520" x2={X(t)} y2="532" class="c13s-axe" />
      <text x={X(t)} y="558" class="c13s-tic">{t > 0 ? '+' + t : t < 0 ? '−' + -t : '0'}</text>
    {/each}
    <text x="740" y="604" class="c13s-titre-x">marge de victoire (points)</text>
    <text x="140" y="24" class="c13s-titre-y">enrichissement après l’élection</text>
    <line x1="740" y1="40" x2="740" y2="520" class="c13s-seuil" />
    <text x="740" y="24" class="c13s-st">0&#8239;: gagner ou perdre</text>
    <text x="1340" y="24" class="c13s-fictif">illustration fictive</text>

    <!-- les points -->
    {#each PTS as p, i (i)}
      <circle cx={X(p.m)} cy={Y(p.v)} r="9" class="c13s-pt" class:c13s-g={p.gagne}
        class:c13s-pale={e === 2 && !p.pres} class:c13s-mi={e >= 3 && !p.pres} />
    {/each}

    <!-- temps 3 : les droites et le saut -->
    <g class="c13s-droites" class:c13s-vu={e >= 3}>
      <line x1={X(-20)} y1={Y(G.a - 20 * G.b)} x2={X(0)} y2={Y(G.a)} pathLength="1" class="c13s-d" />
      <line x1={X(0)} y1={Y(D.a)} x2={X(20)} y2={Y(D.a + 20 * D.b)} pathLength="1" class="c13s-d" />
      <line x1="740" y1={Y(G.a)} x2="740" y2={Y(D.a)} class="c13s-saut" />
      <circle cx="740" cy={Y(G.a)} r="8" class="c13s-bout" />
      <circle cx="740" cy={Y(D.a)} r="8" class="c13s-bout" />
      <text x="724" y={Y((G.a + D.a) / 2) + 8} class="c13s-sautt">saut</text>
    </g>
  </svg>
  <p class="c13s-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="c13s-cap">Illustration fictive · l’étude&#8239;: Fisman, Schulz et Vig (2014) · Arel-Bundock (2021), p.&#8239;205-208</p>
</div>

<style>
  .c13s { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 60vh; overflow: visible; }
  text { font-family: var(--dk-mono); }

  .c13s-axe { stroke: var(--dk-encre); stroke-width: 2; }
  .c13s-tic { font-size: 21px; text-anchor: middle; fill: var(--dk-gris); }
  .c13s-titre-x { font-size: 22px; text-anchor: middle; fill: var(--dk-encre); }
  .c13s-titre-y { font-size: 22px; fill: var(--dk-encre); }
  .c13s-seuil { stroke: var(--dk-encre); stroke-width: 3; stroke-dasharray: 12 9; }
  .c13s-st { font-size: 22px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .c13s-fictif { font-size: 20px; text-anchor: end; fill: var(--dk-gris); font-style: italic; }

  .c13s-pt { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 3; transition: opacity 0.5s; }
  .c13s-pt.c13s-g { fill: var(--dk-encre); }
  .c13s-pt.c13s-pale { opacity: 0.15; }
  .c13s-pt.c13s-mi { opacity: 0.35; }

  .c13s-groupes, .c13s-bande, .c13s-droites { opacity: 0; transition: opacity 0.5s; }
  .c13s-zone { fill: var(--dk-fond-2); }
  .c13s-zone.c13s-zr { fill: var(--dk-filet); fill-opacity: 0.5; }
  .c13s-zt { font-size: 24px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .c13s-moy { stroke: var(--dk-encre); stroke-width: 3; stroke-dasharray: 14 8; }
  .c13s-ml { font-size: 20px; fill: var(--dk-encre); paint-order: stroke; stroke: var(--dk-fond); stroke-width: 6; }
  .c13s-ml.c13s-fin { text-anchor: end; }

  .c13s-bande rect { fill: var(--dk-accent); fill-opacity: 0.1; stroke: var(--dk-accent); stroke-width: 2; }
  .c13s-bt { font-size: 21px; font-weight: 700; fill: var(--dk-accent); }

  .c13s-d { stroke: var(--dk-encre); stroke-width: 5; stroke-linecap: square; stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 0.9s ease-out; }
  .c13s-droites.c13s-vu .c13s-d { stroke-dashoffset: 0; }
  .c13s-saut { stroke: var(--dk-accent); stroke-width: 6; }
  .c13s-bout { fill: var(--dk-accent); }
  .c13s-sautt { font-size: 24px; font-weight: 700; text-anchor: end; fill: var(--dk-accent); paint-order: stroke; stroke: var(--dk-fond); stroke-width: 6; }
  .c13s-saut, .c13s-bout, .c13s-sautt { opacity: 0; transition: opacity 0.4s; }
  .c13s-droites.c13s-vu .c13s-saut, .c13s-droites.c13s-vu .c13s-bout, .c13s-droites.c13s-vu .c13s-sautt { opacity: 1; transition: opacity 0.4s 0.9s; }

  .c13s-vu { opacity: 1; }

  .c13s-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .c13s-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13s-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }

  @media (prefers-reduced-motion: reduce) {
    .c13s-d, .c13s-droites.c13s-vu .c13s-d { transition: none; }
    .c13s-pt, .c13s-groupes, .c13s-bande, .c13s-droites, .c13s-saut, .c13s-bout, .c13s-sautt,
    .c13s-droites.c13s-vu .c13s-saut, .c13s-droites.c13s-vu .c13s-bout, .c13s-droites.c13s-vu .c13s-sautt { transition: none; }
  }
</style>
