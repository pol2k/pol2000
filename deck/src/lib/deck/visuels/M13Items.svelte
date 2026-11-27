<script>
  /**
   * Pourquoi la séance 9 mesurait un concept avec plusieurs questions. Chaque
   * question = le concept + sa propre erreur. La moyenne de plusieurs
   * questions se trompe moins : la pente remonte vers le vrai effet (1).
   *
   *   0  une seule question : la pente vaut 0,50;
   *   1  de 2 à 8 questions, une barre à la fois : 0,67, 0,75, 0,80…;
   *   2  la barre de 4 questions, celle de la console.
   *
   * Pentes : ITEMS (outils/seance13_data.R, set.seed(2026), 100 000 lignes).
   */
  import { brancherTemps } from '../temps.js';
  import { ITEMS } from '$lib/data/seance13.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 2, lire: () => e, ecrire: (v) => (e = v) });
  });

  const BAS = 470, HT = 400, G = 180, PAS = 140, LB = 96;
  const hy = (v) => BAS - v * HT;
  const v2 = (x) => x.toFixed(2).replace('.', ',');
  const LEG = [
    `Une seule question pour mesurer le concept : la pente vaut ${v2(ITEMS[0].pente)} au lieu de 1.`,
    'La moyenne de plusieurs questions : chaque ajout réduit l’erreur, la pente remonte.',
    `Quatre questions : ${v2(ITEMS[3].pente)}. Une échelle se trompe moins qu’une question seule.`
  ];
</script>

<div class="visuel m13i" bind:this={hote}>
  <svg viewBox="0 0 1400 560" role="img" aria-label="La pente estimée selon le nombre de questions dans l’échelle : 0,50 avec une question, 0,80 avec quatre, 0,89 avec huit. Le vrai effet est 1.">
    <line x1={G - 40} y1={hy(1)} x2={G + 8 * PAS} y2={hy(1)} class="vrai" />
    <text x={G + 8 * PAS + 10} y={hy(1) + 9} class="eti-v">vrai effet&#8239;: 1</text>
    <line x1={G - 40} y1={BAS} x2={G + 8 * PAS} y2={BAS} class="sol" />
    {#each ITEMS as it, i (it.k)}
      {@const vu = i === 0 || e >= 1}
      <g class="barre" class:vu class:fort={e === 2 && it.k === 4} class:pale={e === 2 && it.k !== 4}>
        <rect x={G + i * PAS} y={hy(it.pente)} width={LB} height={it.pente * HT} style="transform: scaleY({vu ? 1 : 0}); transition-delay: {e === 1 ? i * 160 : 0}ms" />
        <text x={G + i * PAS + LB / 2} y={hy(it.pente) - 14} class="val" style="transition-delay: {e === 1 ? i * 160 + 300 : 0}ms">{v2(it.pente)}</text>
        <text x={G + i * PAS + LB / 2} y={BAS + 40} class="k">{it.k}</text>
      </g>
    {/each}
    <text x={G + 4 * PAS - 22} y={BAS + 84} class="titre-axe">nombre de questions dans l’échelle</text>
  </svg>
  <p class="legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="cap">Données simulées · set.seed(2026) · chaque question = le concept + une erreur de même taille</p>
</div>

<style>
  .m13i { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 54vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .vrai { stroke: #2f6db5; stroke-width: 4; stroke-dasharray: 14 8; }
  .eti-v { font-size: 24px; font-weight: 700; fill: #2f6db5; }
  .sol { stroke: var(--dk-encre); stroke-width: 3; }
  .barre { opacity: 0; transition: opacity 0.3s; }
  .barre.vu { opacity: 1; }
  .barre.pale { opacity: 0.3; }
  .barre rect { fill: var(--dk-encre); transform-box: fill-box; transform-origin: bottom; transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1); }
  .barre.fort rect { fill: var(--dk-accent); }
  .val { font-size: 26px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .barre.fort .val { fill: var(--dk-accent); }
  .k { font-size: 28px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .titre-axe { font-size: 24px; text-anchor: middle; fill: var(--dk-gris); }
  .legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
  @media (prefers-reduced-motion: reduce) { .barre, .barre rect { transition: none; } }
</style>
