<script>
  /**
   * Le sens du biais par variable omise, avec les deux exemples
   * d'Arel-Bundock (2021), p. 154-155 : les livres à la maison et
   * l'éducation des parents (deux signes +, l'estimé est trop haut);
   * l'alcool et l'exercice (un signe −, l'estimé est trop bas).
   *
   * Sans clic (à la demande du professeur) : tout est visible au repos. À
   * l'entrée de la diapo (IntersectionObserver), les boîtes apparaissent,
   * les flèches se tracent, les signes et le verdict suivent, l'exemple de
   * gauche puis celui de droite.
   */
  const EX = [
    { x: 'Livres', y: 'Réussite', z: 'Éducation', z2: 'des parents', sx: '+', sy: '+', res: 'trop haut' },
    { x: 'Alcool', y: 'Santé', z: 'Exercice', z2: '', sx: '−', sy: '+', res: 'trop bas' }
  ];
  // Les deux flèches de Z : du bas de sa boîte au haut de X et de Y, le
  // signe au milieu de la flèche.
  const FL = { y1: 118, y2: 264 };

  let joue = $state(false);
  let hote = $state(null);
  $effect(() => {
    if (!hote || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver((vus) => (joue = vus[vus.length - 1].isIntersecting), { threshold: 0.5 });
    obs.observe(hote);
    return () => obs.disconnect();
  });
</script>

{#snippet boite(x, y, l1, l2, cl = '')}
  <rect x={x} y={y} width="220" height="84" class="c13s-boite {cl}" />
  <text x={x + 110} y={l2 ? y + 36 : y + 51} class="c13s-bt {cl}">{l1}</text>
  {#if l2}<text x={x + 110} y={y + 64} class="c13s-bt {cl}">{l2}</text>{/if}
{/snippet}

<div class="visuel c13s" class:joue bind:this={hote}>
  <svg viewBox="0 0 1400 500" role="img" aria-label="Livres et réussite, avec l’éducation des parents : deux flèches de même signe, le coefficient est trop haut. Alcool et santé, avec l’exercice : deux flèches de signes contraires, le coefficient est trop bas.">
    <defs>
      <marker id="c13s-f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="c13s-pointe" /></marker>
      <marker id="c13s-fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="c13s-pointer" /></marker>
    </defs>
    {#each EX as ex, k (k)}
      {@const o = k * 720}
      <g style="--k: {k}">
        <g class="c13s-boites">
        {@render boite(o + 200, 30, ex.z, ex.z2, 'c13s-z')}
        {@render boite(o + 20, 270, ex.x)}
        {@render boite(o + 400, 270, ex.y)}
        </g>
        {#each [[o + 270, o + 130, ex.sx], [o + 350, o + 510, ex.sy]] as [xa, xb, sg], j (j)}
          <line x1={xa} y1={FL.y1} x2={xb} y2={FL.y2} pathLength="1" class="c13s-fl c13s-r c13s-trace" marker-end="url(#c13s-fr)" />
          <g class="c13s-pop"><circle cx={(xa + xb) / 2} cy={(FL.y1 + FL.y2) / 2} r="26" class="c13s-signe" />
          <text x={(xa + xb) / 2} y={(FL.y1 + FL.y2) / 2 + 13} class="c13s-st">{sg}</text></g>
        {/each}
        <line x1={o + 240} y1="312" x2={o + 396} y2="312" pathLength="1" class="c13s-fl c13s-trace" marker-end="url(#c13s-f)" />
        <text x={o + 320} y="430" class="c13s-res c13s-verdict">le coefficient : {ex.res}</text>
      </g>
    {/each}
  </svg>
  <p class="c13s-legende">Même signe : trop haut. Signes contraires : trop bas. Une règle approximative, pas une loi.</p>
  <p class="c13s-cap">Les deux exemples d’Arel-Bundock (2021), p. 154-155</p>
</div>

<style>
  .c13s { width: 100%; display: flex; flex-direction: column; gap: 0.3em; }
  svg { width: 100%; height: auto; max-height: 56vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .c13s-boite { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 3; }
  .c13s-boite.c13s-z { stroke: var(--dk-accent); stroke-dasharray: 10 7; }
  .c13s-bt { font-size: 24px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .c13s-bt.c13s-z { fill: var(--dk-accent); }
  .c13s-fl { stroke: var(--dk-encre); stroke-width: 4; }
  .c13s-fl.c13s-r { stroke: var(--dk-accent); }
  .c13s-pointe { fill: var(--dk-encre); }
  .c13s-pointer { fill: var(--dk-accent); }
  .c13s-signe { fill: var(--dk-accent); }
  .c13s-st { font-size: 38px; font-weight: 700; text-anchor: middle; fill: white; }
  .c13s-res { font-size: 34px; font-weight: 700; text-anchor: middle; fill: var(--dk-accent); }
  /* L'entrée : au repos, tout est visible; .joue rejoue l'animation. */
  .joue .c13s-boites { animation: c13s-fondu 0.5s both; animation-delay: calc(var(--k) * 1.6s); }
  .joue .c13s-trace { stroke-dasharray: 1; animation: c13s-trace 0.7s ease-out both; animation-delay: calc(var(--k) * 1.6s + 0.4s); }
  .joue .c13s-pop { animation: c13s-fondu 0.4s both; animation-delay: calc(var(--k) * 1.6s + 0.9s); }
  .joue .c13s-verdict { animation: c13s-fondu 0.5s both; animation-delay: calc(var(--k) * 1.6s + 1.2s); }
  @keyframes c13s-fondu { from { opacity: 0; } to { opacity: 1; } }
  @keyframes c13s-trace { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
  @media (prefers-reduced-motion: reduce) {
    .joue .c13s-boites, .joue .c13s-trace, .joue .c13s-pop, .joue .c13s-verdict { animation: none; }
  }
  .c13s-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; min-height: 2.6em; }
    .c13s-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
</style>
