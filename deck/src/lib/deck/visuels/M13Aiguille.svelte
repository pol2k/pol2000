<script>
  /**
   * Un biais ne disparaît pas avec plus de données. La simulation des livres
   * (vrai effet : 0,5), refaite 40 fois à trois tailles d'échantillon. Chaque
   * estimé sans contrôle tombe comme une fléchette sur une règle.
   *
   *   0  la règle et le vrai effet;
   *   1  40 échantillons de 100 : les fléchettes s'éparpillent autour de 1,5;
   *   2  40 échantillons de 1 000 : plus serrées, toujours autour de 1,5;
   *   3  40 échantillons de 100 000 : un seul trait, à 1,5. L'écart avec le
   *      vrai effet, c'est le biais.
   *
   * Les estimés viennent de AIGUILLE (outils/seance13_data.R, set.seed(2026)).
   */
  import { brancherTemps } from '../temps.js';
  import { AIGUILLE, OMISE } from '$lib/data/seance13.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 3, lire: () => e, ecrire: (v) => (e = v) });
  });

  const G = 200, D = 1320;
  const px = (v) => G + (v / 2) * (D - G);
  const RANGS = [150, 290, 430];
  const v1 = (x) => x.toFixed(1).replace('.', ',');
  const fmtN = (n) => n.toLocaleString('fr-CA');
  const moy = (a) => a.reduce((s, x) => s + x, 0) / a.length;
  const LEG = [
    `Le vrai effet des livres : ${v1(OMISE.vrai)}. On refait la même étude 40 fois.`,
    '40 échantillons de 100 personnes, sans contrôler l’éducation des parents.',
    '40 échantillons de 1 000 : les estimés se resserrent.',
    `40 échantillons de 100 000 : tous à ${v1(moy(AIGUILLE[2].estimes))}. Plus de données ne rapproche pas du vrai effet.`
  ];
</script>

<div class="visuel m13a" bind:this={hote}>
  <svg viewBox="0 0 1400 560" role="img" aria-label="Une règle de 0 à 2. Le vrai effet est à 0,5. Les estimés de 40 échantillons de 100, de 1 000 puis de 100 000 personnes se resserrent tous autour de 1,5 : le biais reste.">
    <!-- le vrai effet -->
    <line x1={px(OMISE.vrai)} y1="70" x2={px(OMISE.vrai)} y2="490" class="m13a-vrai" />
    <text x={px(OMISE.vrai)} y="50" class="m13a-eti">vrai effet</text>

    {#each AIGUILLE as a, k (a.n)}
      {@const y = RANGS[k]}
      <g class="m13a-rang" class:m13a-vu={e >= k + 1}>
        <line x1={G} y1={y} x2={D} y2={y} class="m13a-regle" />
        <text x={G - 24} y={y + 10} class="m13a-n">n = {fmtN(a.n)}</text>
        {#each a.estimes as v, i (i)}
          <line x1={px(v)} y1={y - 34} x2={px(v)} y2={y} class="m13a-trait" style="transition-delay: {i * 18}ms" />
        {/each}
      </g>
    {/each}

    <!-- l'axe -->
    {#each [0, 0.5, 1, 1.5, 2] as t (t)}
      <line x1={px(t)} y1="490" x2={px(t)} y2="504" class="m13a-graduation" />
      <text x={px(t)} y="538" class="m13a-t">{v1(t)}</text>
    {/each}
    <line x1={G} y1="490" x2={D} y2="490" class="m13a-axe" />

    <!-- le biais -->
    <g class="m13a-biais" class:m13a-vu={e >= 3}>
      <path d="M {px(OMISE.vrai)} 470 L {px(moy(AIGUILLE[2].estimes))} 470" />
      <text x={(px(OMISE.vrai) + px(moy(AIGUILLE[2].estimes))) / 2} y="458">le biais</text>
    </g>
  </svg>
  <p class="m13a-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="m13a-cap">Données simulées · set.seed(2026) · chaque trait est l’estimé d’un échantillon</p>
</div>

<style>
  .m13a { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 54vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .m13a-vrai { stroke: #2f6db5; stroke-width: 5; }
  .m13a-eti { font-size: 26px; font-weight: 700; fill: #2f6db5; text-anchor: middle; }
  .m13a-regle { stroke: var(--dk-filet); stroke-width: 2; }
  .m13a-n { font-size: 24px; font-weight: 700; text-anchor: end; fill: var(--dk-encre); }
  .m13a-rang { opacity: 0; transition: opacity 0.3s; }
  .m13a-rang.m13a-vu { opacity: 1; }
  .m13a-trait { stroke: var(--dk-accent); stroke-width: 3; opacity: 0.8; transform: translateY(-60px); transition: transform 0.5s cubic-bezier(0.3, 1.4, 0.6, 1); }
  .m13a-vu .m13a-trait { transform: none; }
  .m13a-axe { stroke: var(--dk-encre); stroke-width: 3; }
  .m13a-graduation { stroke: var(--dk-encre); stroke-width: 3; }
  .m13a-t { font-size: 24px; text-anchor: middle; fill: var(--dk-encre); }
  .m13a-biais { opacity: 0; transition: opacity 0.5s 0.6s; }
  .m13a-biais.m13a-vu { opacity: 1; }
  .m13a-biais path { stroke: var(--dk-encre); stroke-width: 4; marker-start: none; }
  .m13a-biais text { font-size: 26px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .m13a-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .m13a-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .m13a-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
  @media (prefers-reduced-motion: reduce) { .m13a-trait, .m13a-rang, .m13a-biais { transition: none; } }
</style>
