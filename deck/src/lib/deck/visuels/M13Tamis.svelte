<script>
  /**
   * Sélectionner sur la variable dépendante (Arel-Bundock 2021, ch. 9,
   * figure 9.1), avec un tamis. Les mêmes 300 points, trois fois.
   *
   *   0  tout le nuage : la pente vaut 0,80, le vrai effet;
   *   1  un tamis horizontal à Y = 0 : les points du bas tombent;
   *   2  la droite des points qui restent : 0,39. Trier sur Y fausse la pente;
   *   3  le tamis passe à la verticale, à X = 0 : les points de gauche
   *      tombent, la pente reste 0,81. Trier sur X ne fausse pas la pente.
   *
   * Points (les 300 premières lignes) et pentes (sur les 100 000 lignes) :
   * SELECTION (outils/seance13_data.R, set.seed(2026)).
   */
  import { brancherTemps } from '../temps.js';
  import { SELECTION } from '$lib/data/seance13.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 3, lire: () => e, ecrire: (v) => (e = v) });
  });

  const G = 120, D = 1060, H = 30, B = 540;
  const px = (v) => G + ((v + 3.2) / 6.4) * (D - G);
  const py = (v) => B - ((v + 4.2) / 8.4) * (B - H);
  const v2 = (x) => x.toFixed(2).replace('.', ',');
  const droite = (m, x0 = -3, x1 = 3) => ({ x1: px(x0), y1: py(m.a + m.b * x0), x2: px(x1), y2: py(m.a + m.b * x1) });
  const { tout, surY, surX } = SELECTION;
  const tombe = (p) => (e === 1 || e === 2 ? p.y <= 0 : e === 3 ? p.x <= 0 : false);
  const LEG = [
    `Tout le nuage : la pente vaut ${v2(tout.b)}. C’est le vrai effet.`,
    'On ne garde que les cas où Y dépasse 0 : les autres passent à travers le tamis.',
    `Parmi les cas qui restent, la pente tombe à ${v2(surY.b)}.`,
    `Trier sur X plutôt que sur Y : la pente reste ${v2(surX.b)}.`
  ];
</script>

<div class="visuel m13t" bind:this={hote}>
  <svg viewBox="0 0 1100 620" role="img" aria-label="Un nuage de 300 points simulés, pente 0,80. Si on ne garde que les points où Y dépasse 0, la pente tombe à 0,39. Si on ne garde que les points où X dépasse 0, la pente reste 0,81.">
    <line x1={G} y1={B} x2={D} y2={B} class="axe" />
    <line x1={G} y1={B} x2={G} y2={H} class="axe" />
    <text x={(G + D) / 2} y={B + 50} class="titre-axe">X →</text>
    <text x={G - 34} y={(H + B) / 2} class="titre-axe">Y</text>

    {#each SELECTION.points as p, i (i)}
      <circle cx={px(p.x)} cy={py(p.y)} r="6" class="pt" class:tombe={tombe(p)} style="transition-delay: {tombe(p) ? (i % 30) * 14 : 0}ms" />
    {/each}

    <!-- le tamis -->
    <g class="tamis" class:vu={e === 1 || e === 2}>
      <line x1={G} y1={py(0)} x2={D} y2={py(0)} />
      <text x={D} y={py(0) - 14}>Y &gt; 0</text>
    </g>
    <g class="tamis" class:vu={e === 3}>
      <line x1={px(0)} y1={H} x2={px(0)} y2={B} />
      <text x={px(0) + 14} y={H + 24} class="g">X &gt; 0</text>
    </g>

    <line {...droite(tout)} class="droite" class:pale={e >= 2} />
    <text x={D - 6} y={py(tout.a + tout.b * 3) - 16} class="etiq" class:pale={e >= 2}>{v2(tout.b)}</text>
    <line {...droite(surY)} class="sel" class:vu={e === 2} />
    <text x={D - 6} y={py(surY.a + surY.b * 3) + 40} class="etiq rouge" class:vu={e === 2}>{v2(surY.b)}</text>
    <line {...droite(surX, 0, 3)} class="sel" class:vu={e === 3} />
    <text x={D - 6} y={py(surX.a + surX.b * 3) + 40} class="etiq rouge" class:vu={e === 3}>{v2(surX.b)}</text>
  </svg>
  <p class="legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="cap">Données simulées · set.seed(2026) · 300 des 100 000 points · pentes estimées sur les 100 000</p>
</div>

<style>
  .m13t { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 0.25em; }
  svg { width: 100%; max-width: 44em; height: auto; max-height: 52vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .axe { stroke: var(--dk-encre); stroke-width: 3; }
  .titre-axe { font-size: 30px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .pt { fill: var(--dk-gris-2); opacity: 0.8; transition: transform 0.9s cubic-bezier(0.5, 0, 0.9, 0.5), opacity 0.9s; }
  .pt.tombe { transform: translateY(260px); opacity: 0; }
  .tamis { opacity: 0; transition: opacity 0.4s; }
  .tamis.vu { opacity: 1; }
  .tamis line { stroke: var(--dk-accent); stroke-width: 6; stroke-dasharray: 18 8; }
  .tamis text { font-size: 28px; font-weight: 700; fill: var(--dk-accent); text-anchor: end; }
  .tamis text.g { text-anchor: start; }
  .droite { stroke: var(--dk-encre); stroke-width: 6; transition: opacity 0.4s; }
  .droite.pale, .etiq.pale { opacity: 0.2; }
  .sel { stroke: var(--dk-accent); stroke-width: 8; opacity: 0; transition: opacity 0.5s 0.5s; }
  .sel.vu { opacity: 1; }
  .etiq { font-size: 30px; font-weight: 700; fill: var(--dk-encre); text-anchor: end; transition: opacity 0.4s; }
  .etiq.rouge { fill: var(--dk-accent); opacity: 0; }
  .etiq.rouge.vu { opacity: 1; }
  .legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
  @media (prefers-reduced-motion: reduce) { .pt, .tamis, .droite, .sel, .etiq { transition: none; } }
</style>
