<script>
  /**
   * Toutes les façons de tirer à pile ou face. Les six personnes de
   * l’exemple fictif (SIX) se séparent en deux groupes de trois de 20
   * façons (VINGT, généré par outils/seance13c_data.R). Chaque façon donne
   * un estimé de l’effet de l’université : un point sur l’axe. Les valeurs
   * égales s’empilent.
   *
   *   0  l’axe et le vrai effet (2), rien d’autre;
   *   1  notre tirage en classe (Jade, Félix, Samuel) : un point rouge,
   *      à 2, nommé; le nom s’efface à l’étape suivante, le rouge reste;
   *   2  les 20 tirages possibles apparaissent l’un après l’autre : de −1
   *      à 5, des erreurs dans les deux sens;
   *   3  la moyenne des 20 (SIX.moy20) : un triangle rouge sous l’axe,
   *      exactement sur le vrai effet;
   *   4  quand chacun choisit (Léa, Félix, Anh), on obtient toujours le
   *      même groupe : le point à 5, en noir cerclé de rouge.
   *
   * Aucun hasard dans le dessin : l’ordre d’empilement suit l’ordre de
   * VINGT, sauf notre tirage, posé en bas de sa pile.
   */
  import { brancherTemps } from '../temps.js';
  import { SIX, VINGT } from '$lib/data/seance13c.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 4, lire: () => e, ecrire: (v) => (e = v) });
  });

  const LEG = [
    'Six personnes, deux groupes de trois : il y a 20 façons de les séparer.',
    'Notre tirage : Jade, Félix et Samuel. Estimé : 2.',
    'Les 20 tirages possibles. Certains se trompent, dans les deux sens.',
    'En moyenne, le hasard tombe sur le vrai effet.',
    'Quand chacun choisit, on tombe toujours sur le même tirage : le pire.'
  ];

  const f = (v) => String(Math.round(v * 10) / 10).replace('.', ',').replace('-', '−');
  const meme = (a, b) => a.length === b.length && a.every((n) => b.includes(n));

  // L'axe : de −1 à 5.
  const AMIN = -1, AMAX = 5, X0 = 140, X1 = 1260, AXE = 380;
  const x = (v) => X0 + ((v - AMIN) / (AMAX - AMIN)) * (X1 - X0);
  const R = 24, PAS = 54;

  // Les piles : notre tirage d'abord, puis l'ordre de VINGT.
  const ordre = [...VINGT.keys()].sort(
    (a, b) => (meme(VINGT[b].membres, SIX.piece) ? 1 : 0) - (meme(VINGT[a].membres, SIX.piece) ? 1 : 0)
  );
  const hauteur = new Map();
  const POINTS = ordre.map((i, rang) => {
    const t = VINGT[i];
    const cle = Math.round(t.estime * 3);
    const k = hauteur.get(cle) ?? 0;
    hauteur.set(cle, k + 1);
    return {
      cx: x(t.estime),
      cy: AXE - R - 8 - k * PAS,
      piece: meme(t.membres, SIX.piece),
      choix: meme(t.membres, SIX.choix),
      d: rang * 0.07
    };
  });
  const PIECE = POINTS.find((p) => p.piece);
  const CHOIX = POINTS.find((p) => p.choix);
  const XV = x(SIX.vrai);
  const XM = x(SIX.moy20);
  const TICKS = Array.from({ length: AMAX - AMIN + 1 }, (_, i) => AMIN + i);
</script>

<div class="visuel c13v" bind:this={hote}>
  <svg viewBox="0 0 1400 520" role="img" aria-label="Les 20 façons de séparer six personnes en deux groupes de trois donnent 20 estimés de l’effet, de moins 1 à 5. Le vrai effet est 2. Notre tirage à pile ou face, Jade, Félix et Samuel, donne 2. La moyenne des 20 estimés est 2. Quand chacun choisit, le groupe est toujours Léa, Félix et Anh, et l’estimé est 5.">
    <!-- le vrai effet -->
    <line x1={XV} y1="64" x2={XV} y2={AXE} class="c13v-vrai" />
    <text x={XV} y="48" class="c13v-vrai-t">vrai effet&#8239;: {f(SIX.vrai)}</text>

    <!-- l'axe -->
    <line x1={X0 - 30} y1={AXE} x2={X1 + 30} y2={AXE} class="c13v-axe" />
    {#each TICKS as t (t)}
      <line x1={x(t)} y1={AXE} x2={x(t)} y2={AXE + 12} class="c13v-axe" />
      <text x={x(t)} y={AXE + 40} class="c13v-tick">{f(t)}</text>
    {/each}
    <text x={X1 + 30} y={AXE + 118} class="c13v-tick c13v-fin">estimé de l’effet</text>

    <!-- les 20 tirages -->
    {#each POINTS as p, i (i)}
      <circle cx={p.cx} cy={p.cy} r={R} class="c13v-pt"
        class:c13v-vu={e >= 2 || (e >= 1 && p.piece)}
        class:c13v-piece={p.piece}
        class:c13v-choix={p.choix && e >= 4}
        style="--d: {p.piece ? 0 : p.d}s" />
    {/each}

    <!-- 1 : notre tirage (le nom s'efface quand les autres points arrivent; le point reste rouge) -->
    <g class="c13v-lab" class:c13v-vu={e === 1}>
      <text x={PIECE.cx - R - 16} y={PIECE.cy - 12} class="c13v-nom c13v-r c13v-fin">notre tirage</text>
      <text x={PIECE.cx - R - 16} y={PIECE.cy + 18} class="c13v-sous c13v-fin">Jade, Félix, Samuel</text>
    </g>

    <!-- 3 : la moyenne des 20 -->
    <g class="c13v-lab" class:c13v-vu={e >= 3}>
      <path d="M {XM} {AXE + 54} L {XM + 16} {AXE + 82} L {XM - 16} {AXE + 82} Z" class="c13v-tri" />
      <text x={XM} y={AXE + 118} class="c13v-nom c13v-r">moyenne des 20&#8239;: {f(SIX.moy20)}</text>
    </g>

    <!-- 4 : chacun choisit -->
    <g class="c13v-lab" class:c13v-vu={e >= 4}>
      <line x1={CHOIX.cx} y1={CHOIX.cy - R - 6} x2={CHOIX.cx} y2="262" class="c13v-lien" />
      <text x={CHOIX.cx + 30} y="214" class="c13v-nom c13v-fin">chacun choisit&#8239;:</text>
      <text x={CHOIX.cx + 30} y="246" class="c13v-sous c13v-fin">Léa, Félix, Anh</text>
    </g>
  </svg>
  <p class="c13v-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="c13v-cap">Exemple fictif · Arel-Bundock (2021), chapitre 7</p>
</div>

<style>
  .c13v { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 60vh; overflow: visible; }
  text { font-family: var(--dk-mono); }

  .c13v-vrai { stroke: var(--dk-accent); stroke-width: 4; }
  .c13v-vrai-t { font-size: 24px; font-weight: 700; text-anchor: middle; fill: var(--dk-accent); }

  .c13v-axe { stroke: var(--dk-encre); stroke-width: 3; }
  .c13v-tick { font-size: 22px; text-anchor: middle; fill: var(--dk-gris); }
  .c13v-fin { text-anchor: end; }

  .c13v-pt { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 3; opacity: 0; transition: opacity 0.2s, fill 0.4s, stroke 0.4s, stroke-width 0.4s; }
  .c13v-pt.c13v-vu { opacity: 1; transition: opacity 0.4s var(--d), fill 0.4s, stroke 0.4s, stroke-width 0.4s; }
  .c13v-pt.c13v-piece { fill: var(--dk-accent); stroke: var(--dk-accent); }
  .c13v-pt.c13v-choix { fill: var(--dk-encre); stroke: var(--dk-accent); stroke-width: 7; }

  .c13v-lab { opacity: 0; transition: opacity 0.2s; }
  .c13v-lab.c13v-vu { opacity: 1; transition: opacity 0.5s; }
  .c13v-lien { fill: none; stroke: var(--dk-encre); stroke-width: 2.5; }
  .c13v-nom { font-size: 24px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .c13v-sous { font-size: 22px; text-anchor: middle; fill: var(--dk-encre); }
  .c13v-nom.c13v-fin, .c13v-sous.c13v-fin { text-anchor: end; }
  .c13v-r { fill: var(--dk-accent); }
  .c13v-tri { fill: var(--dk-accent); }

  .c13v-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .c13v-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13v-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }

  @media (prefers-reduced-motion: reduce) {
    .c13v-pt, .c13v-pt.c13v-vu, .c13v-lab, .c13v-lab.c13v-vu { transition: none; }
  }
</style>
