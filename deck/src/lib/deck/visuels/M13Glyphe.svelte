<script>
  /**
   * Le petit dessin de chaque biais, repris de sa grande figure : des
   * ficelles (variable omise), un tamis (sélection), des points qui glissent
   * (mesure), deux roues (simultanéité). Pour l'ordre du jour, le bilan et
   * l'exercice. Statique.
   *
   *   type  'omise' | 'selection' | 'mesure' | 'simultaneite'
   */
  let { type = 'omise' } = $props();

  function roue(cx, cy, n, r1, r2) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * Math.PI, d = (2 * Math.PI) / n;
      const p = (ang, r) => `${(cx + r * Math.cos(ang)).toFixed(1)} ${(cy + r * Math.sin(ang)).toFixed(1)}`;
      pts.push(p(a, r1), p(a + d * 0.12, r2), p(a + d * 0.45, r2), p(a + d * 0.57, r1));
    }
    return 'M ' + pts.join(' L ') + ' Z';
  }
  const POINTS = [[22, 70], [34, 58], [46, 62], [58, 44], [70, 48], [82, 30], [94, 34], [40, 76], [76, 24]];
</script>

<svg viewBox="0 0 120 100" class="m13gl" aria-hidden="true">
  {#if type === 'omise'}
    <path d="M 30 14 L 90 14" class="trait" />
    <path d="M 60 6 L 60 14" class="trait" />
    <path d="M 36 14 L 30 58 M 84 14 L 90 58" class="ficelle" />
    <rect x="16" y="58" width="28" height="34" class="plein" />
    <rect x="76" y="58" width="28" height="34" class="plein" />
  {:else if type === 'selection'}
    {#each [0, 1, 2, 3] as c (c)}
      <circle cx={24 + c * 24} cy="18" r="6" class="pt" />
    {/each}
    <path d="M 10 46 L 110 46" class="tamis" />
    {#each [0, 1, 2] as c (c)}
      <circle cx={36 + c * 24} cy={70 + (c % 2) * 14} r="6" class="pt gris" />
    {/each}
  {:else if type === 'mesure'}
    <path d="M 14 86 L 106 22" class="trait" />
    {#each POINTS as [x, y], i (i)}
      <circle cx={x + (i % 2 ? 9 : -9)} cy={y} r="5" class="pt" />
    {/each}
  {:else}
    <path d={roue(38, 50, 9, 22, 30)} class="roue" />
    <path d={roue(88, 50, 9, 22, 30)} class="roue" transform="rotate(20 88 50)" />
    <circle cx="38" cy="50" r="6" class="plein" />
    <circle cx="88" cy="50" r="6" class="plein" />
  {/if}
</svg>

<style>
  .m13gl { width: 100%; height: auto; display: block; }
  .trait { fill: none; stroke: var(--dk-encre); stroke-width: 5; stroke-linecap: round; }
  .ficelle { fill: none; stroke: var(--dk-accent); stroke-width: 3; stroke-dasharray: 2 4; stroke-linecap: round; }
  .plein { fill: var(--dk-encre); }
  .pt { fill: var(--dk-accent); }
  .pt.gris { fill: var(--dk-gris-2); }
  .tamis { stroke: var(--dk-accent); stroke-width: 5; stroke-dasharray: 10 5; }
  .roue { fill: var(--dk-fond-2); stroke: var(--dk-encre); stroke-width: 3; stroke-linejoin: round; }
</style>
