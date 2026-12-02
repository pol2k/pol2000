<script>
  /**
   * Plus de monde, moins d’écart. 200 personnes simulées dans R, séparées
   * 1 000 fois à pile ou face (MILLE, outils/seance13c_data.R). Chaque
   * tirage donne un estimé de l’effet; on empile les 1 000 estimés en
   * histogramme (tranches de 0,1, comptées ici à partir des données).
   *
   *   0  l’histogramme se construit, autour du vrai effet (2);
   *   1  la moyenne des 1 000 estimés (2,0) : un triangle sous l’axe, et
   *      l’étendue des estimés (de 1,2 à 2,9) au-dessus des bâtons;
   *   2  quand chacun choisit : un seul estimé, loin à droite (5,2), en
   *      noir cerclé de rouge.
   *
   * Les bâtons montent quand la figure entre à l’écran
   * (IntersectionObserver), mais l’état de repos est complet sans cette
   * animation.
   */
  import { brancherTemps } from '../temps.js';
  import { MILLE } from '$lib/data/seance13c.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 2, lire: () => e, ecrire: (v) => (e = v) });
  });

  /* La montée des bâtons se rejoue chaque fois que la figure entre à l’écran. */
  let joue = $state(false);
  $effect(() => {
    if (!hote || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver((vus) => (joue = vus[vus.length - 1].isIntersecting));
    obs.observe(hote);
    return () => obs.disconnect();
  });

  const mille = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const f = (v, d = 1) => v.toFixed(d).replace('.', ',');

  const LEG = [
    `${MILLE.n} personnes, tirées ${mille(MILLE.tirages)} fois à pile ou face.`,
    'Les estimés se serrent autour du vrai effet.',
    'Sans hasard, l’estimé rate la cible, et plus de données n’y change rien.'
  ];

  // L'axe : de 0 à 6.
  const AMIN = 0, AMAX = 6, X0 = 110, X1 = 1290, AXE = 400, HMAX = 260;
  const x = (v) => X0 + ((v - AMIN) / (AMAX - AMIN)) * (X1 - X0);

  // Les tranches de 0,1 : [j/10, (j+1)/10).
  const LARGEUR = 0.1;
  const compte = new Map();
  for (const v of MILLE.estimes) {
    const j = Math.floor(v / LARGEUR + 1e-9);
    compte.set(j, (compte.get(j) ?? 0) + 1);
  }
  const YMAX = Math.max(...compte.values());
  const BATONS = [...compte.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([j, n], k) => ({ x: x(j * LARGEUR), h: (n / YMAX) * HMAX, k }));
  const LB = x(LARGEUR) - x(0);

  const MIN = Math.min(...MILLE.estimes);
  const MAX = Math.max(...MILLE.estimes);
  const XV = x(MILLE.vrai);
  const XM = x(MILLE.moyenne);
  const XC = x(MILLE.choix);
  const TICKS = Array.from({ length: AMAX - AMIN + 1 }, (_, i) => AMIN + i);
  const YE = AXE - HMAX - 34; // l'étendue, au-dessus du plus haut bâton
</script>

<div class="visuel c13m" bind:this={hote}>
  <svg viewBox="0 0 1400 540" role="img" aria-label="Histogramme de {mille(MILLE.tirages)} estimés de l’effet, chacun obtenu en séparant {MILLE.n} personnes simulées à pile ou face. Les estimés vont de {f(MIN)} à {f(MAX)}, autour du vrai effet, {MILLE.vrai}; leur moyenne est {f(MILLE.moyenne)}. Quand chacun choisit, l’estimé est {f(MILLE.choix)}.">
    <!-- les bâtons -->
    <g class:c13m-joue={joue}>
      {#each BATONS as b (b.k)}
        <rect x={b.x + 1.5} y={AXE - b.h} width={LB - 3} height={b.h} class="c13m-baton" style="--k: {b.k}" />
      {/each}
    </g>

    <!-- le vrai effet -->
    <line x1={XV} y1="64" x2={XV} y2={AXE} class="c13m-vrai" />
    <text x={XV} y="48" class="c13m-vrai-t">vrai effet&#8239;: {MILLE.vrai}</text>

    <!-- l'axe -->
    <line x1={X0 - 20} y1={AXE} x2={X1 + 20} y2={AXE} class="c13m-axe" />
    {#each TICKS as t (t)}
      <line x1={x(t)} y1={AXE} x2={x(t)} y2={AXE + 12} class="c13m-axe" />
      <text x={x(t)} y={AXE + 40} class="c13m-tick">{t}</text>
    {/each}
    <text x={X1 + 20} y={AXE + 118} class="c13m-tick c13m-fin">estimé de l’effet</text>

    <!-- 1 : la moyenne et l'étendue -->
    <g class="c13m-lab" class:c13m-vu={e >= 1}>
      <path d="M {XM} {AXE + 54} L {XM + 16} {AXE + 82} L {XM - 16} {AXE + 82} Z" class="c13m-tri" />
      <text x={XM} y={AXE + 118} class="c13m-nom">moyenne des {mille(MILLE.tirages)}&#8239;: {f(MILLE.moyenne)}</text>
      <path d="M {x(MIN)} {YE - 12} L {x(MIN)} {YE + 12} M {x(MIN)} {YE} L {x(MAX)} {YE} M {x(MAX)} {YE - 12} L {x(MAX)} {YE + 12}" class="c13m-etendue" />
      <text x={x(MAX) + 20} y={YE + 8} class="c13m-sous">de {f(MIN)} à {f(MAX)}</text>
    </g>

    <!-- 2 : chacun choisit -->
    <g class="c13m-lab" class:c13m-vu={e >= 2}>
      <circle cx={XC} cy={AXE - 26} r="20" class="c13m-choix" />
      <text x={XC} y={AXE - 70} class="c13m-val">{f(MILLE.choix)}</text>
      <text x={XC} y={AXE - 112} class="c13m-nom c13m-noir">chacun choisit</text>
    </g>
  </svg>
  <p class="c13m-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="c13m-cap">Données simulées dans R (set.seed(2026)) · outils/seance13c_data.R</p>
</div>

<style>
  .c13m { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 60vh; overflow: visible; }
  text { font-family: var(--dk-mono); }

  .c13m-baton { fill: var(--dk-encre); transform-box: fill-box; transform-origin: 50% 100%; }
  .c13m-joue .c13m-baton { animation: c13m-monte 0.7s cubic-bezier(0.34, 1.2, 0.64, 1) both; animation-delay: calc(var(--k) * 60ms + 200ms); }
  @keyframes c13m-monte { from { transform: scaleY(0); } to { transform: scaleY(1); } }

  .c13m-vrai { stroke: var(--dk-accent); stroke-width: 4; }
  .c13m-vrai-t { font-size: 24px; font-weight: 700; text-anchor: middle; fill: var(--dk-accent); }

  .c13m-axe { stroke: var(--dk-encre); stroke-width: 3; }
  .c13m-tick { font-size: 22px; text-anchor: middle; fill: var(--dk-gris); }
  .c13m-fin { text-anchor: end; }

  .c13m-lab { opacity: 0; transition: opacity 0.2s; }
  .c13m-lab.c13m-vu { opacity: 1; transition: opacity 0.5s; }
  .c13m-tri { fill: var(--dk-accent); }
  .c13m-nom { font-size: 24px; font-weight: 700; text-anchor: middle; fill: var(--dk-accent); }
  .c13m-nom.c13m-noir { fill: var(--dk-encre); }
  .c13m-sous { font-size: 22px; fill: var(--dk-encre); }
  .c13m-etendue { fill: none; stroke: var(--dk-encre); stroke-width: 3; }
  .c13m-choix { fill: var(--dk-encre); stroke: var(--dk-accent); stroke-width: 7; }
  .c13m-val { font-size: 34px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }

  .c13m-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .c13m-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13m-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }

  @media (prefers-reduced-motion: reduce) {
    .c13m-joue .c13m-baton { animation: none; }
    .c13m-lab, .c13m-lab.c13m-vu { transition: none; }
  }
</style>
