<script>
  /**
   * Le sens du biais par variable omise, avec les deux exemples
   * d'Arel-Bundock (2021), p. 154-155 : les livres à la maison et
   * l'éducation des parents (deux signes +, l'estimé est trop haut);
   * l'alcool et l'exercice (un signe −, l'estimé est trop bas).
   *
   *   0  les livres : les deux flèches et leurs signes;
   *   1  même signe : trop haut;
   *   2  l'alcool : les deux flèches et leurs signes;
   *   3  signes contraires : trop bas;
   *   4  la règle, approximative.
   */
  import { brancherTemps } from '../temps.js';

  const LEG = [
    'Les livres à la maison et la réussite scolaire. L’éducation des parents agit sur les deux, dans le même sens.',
    'Deux flèches de même signe : le coefficient des livres est trop haut.',
    'L’alcool et la santé. L’exercice va avec moins d’alcool, et avec une meilleure santé.',
    'Deux flèches de signes contraires : le coefficient de l’alcool est trop bas.',
    'Même signe : trop haut. Signes contraires : trop bas. Le livre précise : une règle approximative, pas une loi.'
  ];
  const EX = [
    { x: 'Livres', y: 'Réussite', z: 'Éducation', z2: 'des parents', sx: '+', sy: '+', res: 'trop haut', voir: 0 },
    { x: 'Alcool', y: 'Santé', z: 'Exercice', z2: '', sx: '−', sy: '+', res: 'trop bas', voir: 2 }
  ];

  // Les deux flèches de Z : du bas de sa boîte (y 114) au haut de X et de Y
  // (y 270), centrées sur chaque boîte; le signe au milieu de la flèche.
  const FL = { y1: 118, y2: 264 };

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: LEG.length - 1, lire: () => e, ecrire: (v) => (e = v) });
  });
</script>

{#snippet boite(x, y, l1, l2, cl = '')}
  <rect x={x} y={y} width="220" height="84" class="c13s-boite {cl}" />
  <text x={x + 110} y={l2 ? y + 36 : y + 51} class="c13s-bt {cl}">{l1}</text>
  {#if l2}<text x={x + 110} y={y + 64} class="c13s-bt {cl}">{l2}</text>{/if}
{/snippet}

<div class="visuel c13s" bind:this={hote}>
  <svg viewBox="0 0 1400 500" role="img" aria-label={LEG.join(' ')}>
    <defs>
      <marker id="c13s-f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="c13s-pointe" /></marker>
      <marker id="c13s-fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="c13s-pointer" /></marker>
    </defs>
    {#each EX as ex, k (k)}
      {@const o = k * 720}
      <g class="c13s-app" class:c13s-vu={e >= ex.voir}>
        {@render boite(o + 200, 30, ex.z, ex.z2, 'c13s-z')}
        {@render boite(o + 20, 270, ex.x)}
        {@render boite(o + 400, 270, ex.y)}
        {#each [[o + 270, o + 130, ex.sx], [o + 350, o + 510, ex.sy]] as [xa, xb, sg], j (j)}
          <line x1={xa} y1={FL.y1} x2={xb} y2={FL.y2} class="c13s-fl c13s-r" marker-end="url(#c13s-fr)" />
          <circle cx={(xa + xb) / 2} cy={(FL.y1 + FL.y2) / 2} r="26" class="c13s-signe" />
          <text x={(xa + xb) / 2} y={(FL.y1 + FL.y2) / 2 + 13} class="c13s-st">{sg}</text>
        {/each}
        <line x1={o + 240} y1="312" x2={o + 396} y2="312" class="c13s-fl" marker-end="url(#c13s-f)" />
      </g>
      <g class="c13s-app" class:c13s-vu={e >= ex.voir + 1}>
        <text x={o + 320} y="430" class="c13s-res">le coefficient : {ex.res}</text>
      </g>
    {/each}
  </svg>
  <p class="c13s-legende"><b>{e + 1}</b>{LEG[e]}</p>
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
  .c13s-app { opacity: 0; transition: opacity 0.5s; }
  .c13s-app.c13s-vu { opacity: 1; }
  .c13s-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; min-height: 2.6em; }
  .c13s-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13s-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
</style>
