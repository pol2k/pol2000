<script>
  /**
   * Le sens du biais de variable omise (Arel-Bundock 2021, ch. 8, tableau
   * 8.1, sans l'algèbre) : il dépend des signes des deux flèches qui partent
   * de la variable omise.
   *
   *   0  les livres : l'éducation des parents agit en + sur les livres et
   *      en + sur la performance;
   *   1  l'estimé sans contrôle glisse du vrai effet vers le haut : trop
   *      haut;
   *   2  l'alcool : l'exercice agit en − sur l'alcool et en + sur la santé;
   *   3  l'estimé glisse vers le bas : trop bas (les méfaits de l'alcool
   *      paraissent plus grands);
   *   4  la règle.
   *
   * Les nombres viennent de OMISE et OMISE_BAS (outils/seance13_data.R).
   */
  import { brancherTemps } from '../temps.js';
  import { OMISE, OMISE_BAS } from '$lib/data/seance13.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 4, lire: () => e, ecrire: (v) => (e = v) });
  });

  const v2 = (x) => x.toFixed(2).replace('.', ',').replace('-', '−');
  const CARTES = [
    { x0: 0, a: 'Éducation des parents', x: 'Livres', y: 'Performance', sx: '+', sy: '+', vrai: OMISE.vrai, sans: OMISE.sans, min: 0, max: 2, vu: 0, glisse: 1, mot: 'trop haut' },
    { x0: 720, a: 'Exercice', x: 'Alcool', y: 'Santé', sx: '−', sy: '+', vrai: OMISE_BAS.vrai, sans: OMISE_BAS.sans, min: -1, max: 0.5, vu: 2, glisse: 3, mot: 'trop bas' }
  ];
  const W = 680;
  const rx = (c, v) => c.x0 + 60 + ((v - c.min) / (c.max - c.min)) * (W - 120);
  const LEG = [
    'Les livres : l’éducation des parents agit en + sur les livres, et en + sur la performance.',
    `Sans contrôle, R donne ${v2(OMISE.sans)} au lieu de ${v2(OMISE.vrai)} : trop haut.`,
    'L’alcool : l’exercice agit en − sur l’alcool, et en + sur la santé.',
    `Sans contrôle, R donne ${v2(OMISE_BAS.sans)} au lieu de ${v2(OMISE_BAS.vrai)} : trop bas. L’alcool paraît plus nocif qu’il ne l’est.`,
    'Deux flèches de même signe : trop haut. Deux signes contraires : trop bas.'
  ];
</script>

<div class="visuel m13s" bind:this={hote}>
  <svg viewBox="0 0 1400 560" role="img" aria-label="Deux exemples. Les livres : deux flèches positives, l’estimé sans contrôle est trop haut. L’alcool : une flèche négative et une positive, l’estimé est trop bas.">
    <defs>
      <marker id="m13s-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="m13s-pt" /></marker>
    </defs>
    {#each CARTES as c (c.x)}
      {@const cx = c.x0 + W / 2}
      <g class="m13s-carte" class:m13s-vu={e >= c.vu}>
        <!-- le mini GOA : la variable omise en haut -->
        <rect x={cx - 190} y="10" width="380" height="70" class="m13s-omise" />
        <text x={cx} y="56" class="m13s-n">{c.a}</text>
        <rect x={c.x0 + 30} y="170" width="200" height="70" class="m13s-b" />
        <text x={c.x0 + 130} y="216" class="m13s-n">{c.x}</text>
        <rect x={c.x0 + W - 260} y="170" width="240" height="70" class="m13s-b" />
        <text x={c.x0 + W - 140} y="216" class="m13s-n">{c.y}</text>
        <path d="M {cx - 110} 84 L {c.x0 + 150} 164" class="m13s-f" marker-end="url(#m13s-p)" />
        <path d="M {cx + 110} 84 L {c.x0 + W - 150} 164" class="m13s-f" marker-end="url(#m13s-p)" />
        <path d="M {c.x0 + 236} 205 L {c.x0 + W - 266} 205" class="m13s-f m13s-gris" marker-end="url(#m13s-p)" />
        <text x={c.x0 + 140} y="146" class="m13s-signe">{c.sx}</text>
        <text x={c.x0 + W - 140} y="146" class="m13s-signe">{c.sy}</text>

        <!-- la règle de l'estimé -->
        <line x1={rx(c, c.min)} y1="380" x2={rx(c, c.max)} y2="380" class="m13s-regle" />
        {#each [c.min, c.vrai, c.max] as t (t)}
          <text x={rx(c, t)} y="420" class="m13s-t">{v2(t).replace(',00', '')}</text>
        {/each}
        <line x1={rx(c, c.vrai)} y1="320" x2={rx(c, c.vrai)} y2="390" class="m13s-vrai" />
        <text x={rx(c, c.vrai)} y="306" class="m13s-eti-v">vrai</text>
        <g class="m13s-est" style="transform: translateX({e >= c.glisse ? rx(c, c.sans) - rx(c, c.vrai) : 0}px)" class:m13s-vu={e >= c.glisse}>
          <circle cx={rx(c, c.vrai)} cy="380" r="16" />
          <text x={rx(c, c.vrai)} y="468" class="m13s-eti-e">{v2(c.sans)}</text>
          <text x={rx(c, c.vrai)} y="504" class="m13s-mot">{c.mot}</text>
        </g>
      </g>
    {/each}
  </svg>
  <p class="m13s-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="m13s-cap">Données simulées · set.seed(2026) · les exemples d’Arel-Bundock (2021, chapitre 8)</p>
</div>

<style>
  .m13s { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 54vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .m13s-carte { opacity: 0; transition: opacity 0.4s; }
  .m13s-carte.m13s-vu { opacity: 1; }
  .m13s-omise { fill: var(--dk-fond); stroke: var(--dk-accent); stroke-width: 4; stroke-dasharray: 12 8; }
  .m13s-b { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 4; }
  .m13s-n { font-size: 28px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .m13s-f { fill: none; stroke: var(--dk-encre); stroke-width: 4; }
  .m13s-f.m13s-gris { stroke: var(--dk-gris-2); }
  .m13s-pt { fill: var(--dk-encre); }
  .m13s-signe { font-size: 56px; font-weight: 700; text-anchor: middle; fill: var(--dk-accent); }
  .m13s-regle { stroke: var(--dk-encre); stroke-width: 3; }
  .m13s-t { font-size: 22px; text-anchor: middle; fill: var(--dk-gris); }
  .m13s-vrai { stroke: #2f6db5; stroke-width: 5; }
  .m13s-eti-v { font-size: 24px; font-weight: 700; text-anchor: middle; fill: #2f6db5; }
  .m13s-est { opacity: 0; transition: transform 1.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s; }
  .m13s-est.m13s-vu { opacity: 1; }
  .m13s-est circle { fill: var(--dk-accent); }
  .m13s-eti-e { font-size: 30px; font-weight: 700; text-anchor: middle; fill: var(--dk-accent); }
  .m13s-mot { font-size: 26px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .m13s-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .m13s-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .m13s-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
  @media (prefers-reduced-motion: reduce) { .m13s-carte, .m13s-est { transition: none; } }
</style>
