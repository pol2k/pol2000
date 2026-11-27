<script>
  /**
   * Le biais de mesure (Arel-Bundock 2021, ch. 10, p. 174-175), sur les
   * mêmes 300 points. Une erreur de mesure déplace chaque point.
   *
   *   0  X et Y bien mesurés : la pente vaut 1,00;
   *   1  X mesuré avec une erreur : chaque point glisse à gauche ou à droite,
   *      la droite pivote et s'aplatit, 0,50. Le biais d'atténuation;
   *   2  X juste, Y mesuré avec une erreur : les points glissent en haut ou
   *      en bas, la droite garde sa pente (0,99), mais le nuage s'étale et
   *      l'erreur type grandit.
   *
   * Points (300 premières lignes) et pentes (100 000 lignes) : MESURE
   * (outils/seance13_data.R, set.seed(2026)).
   */
  import { brancherTemps } from '../temps.js';
  import { MESURE as M } from '$lib/data/seance13.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 2, lire: () => e, ecrire: (v) => (e = v) });
  });

  const G = 120, D = 1060, H = 30, B = 540;
  const KX = (D - G) / 10, KY = (B - H) / 16; // X de −5 à 5, Y de −8 à 8
  const px = (v) => G + (v + 5) * KX;
  const py = (v) => B - (v + 8) * KY;
  const v2 = (x) => x.toFixed(2).replace('.', ',');
  const v4 = (x) => x.toFixed(4).replace('.', ',');
  const modele = $derived(e === 1 ? M.erreurX : e === 2 ? M.erreurY : M.juste);
  // la droite : un trait horizontal centré sur X = 0, qu'on fait pivoter
  const angle = $derived((-Math.atan((modele.b * KY) / KX) * 180) / Math.PI);
  const CX = px(0);
  const L = 4.6 * KX;
  const LEG = [
    `X et Y bien mesurés : la pente vaut ${v2(M.juste.b)}, le vrai effet.`,
    `On mesure X avec une erreur : chaque point glisse à gauche ou à droite. La pente s’aplatit : ${v2(M.erreurX.b)}.`,
    `On mesure Y avec une erreur : la pente reste ${v2(M.erreurY.b)}, mais le nuage s’étale. L’erreur type passe de ${v4(M.juste.se)} à ${v4(M.erreurY.se)}.`
  ];
</script>

<div class="visuel m13f" bind:this={hote}>
  <svg viewBox="0 0 1100 620" role="img" aria-label="300 points simulés, pente 1. Avec une erreur de mesure dans X, les points s’étalent à l’horizontale et la pente tombe à 0,50. Avec une erreur dans Y, les points s’étalent à la verticale et la pente reste près de 1.">
    <line x1={G} y1={B} x2={D} y2={B} class="axe" />
    <line x1={G} y1={B} x2={G} y2={H} class="axe" />
    <text x={(G + D) / 2} y={B + 50} class="titre-axe">X →</text>
    <text x={G - 34} y={(H + B) / 2} class="titre-axe">Y</text>

    {#each M.points as p, i (i)}
      {@const x = e === 1 ? p.xm : p.x}
      {@const y = e === 2 ? p.ym : p.y}
      <circle cx="0" cy="0" r="6" class="pt" class:bouge={e > 0} style="transform: translate({px(x)}px, {py(y)}px); transition-delay: {(i % 25) * 12}ms" />
    {/each}

    <g style="transform: translate({CX}px, {py(modele.a)}px)">
      <line x1={-L} y1="0" x2={L} y2="0" class="droite" class:rouge={e === 1} style="transform: rotate({angle}deg)" />
    </g>
    <text x={D - 6} y={H + 30} class="etiq" class:rouge={e === 1}>pente {v2(modele.b)}</text>
  </svg>
  <p class="legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="cap">Données simulées · set.seed(2026) · 300 des 100 000 points · pentes et erreurs types estimées sur les 100 000</p>
</div>

<style>
  .m13f { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 0.25em; }
  svg { width: 100%; max-width: 44em; height: auto; max-height: 52vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .axe { stroke: var(--dk-encre); stroke-width: 3; }
  .titre-axe { font-size: 30px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .pt { fill: var(--dk-gris-2); opacity: 0.8; transition: transform 1.2s cubic-bezier(0.4, 0, 0.2, 1), fill 0.4s; }
  .pt.bouge { fill: var(--dk-accent); opacity: 0.55; }
  .droite { stroke: var(--dk-encre); stroke-width: 7; transition: transform 1.4s cubic-bezier(0.4, 0, 0.2, 1) 0.4s, stroke 0.4s; }
  .droite.rouge { stroke: var(--dk-accent); }
  .etiq { font-size: 34px; font-weight: 700; fill: var(--dk-encre); text-anchor: end; }
  .etiq.rouge { fill: var(--dk-accent); }
  .legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
  @media (prefers-reduced-motion: reduce) { .pt, .droite { transition: none; } }
</style>
