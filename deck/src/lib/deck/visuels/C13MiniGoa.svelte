<script>
  /**
   * Un GOA minimal : X → Y, la lettre dans une boîte, le nom de la variable
   * dessous. Pour poser une question de recherche sur une page d'article
   * (calque de M8Article) ou dans le quiz « Quel biais ? ».
   *   x, y      les noms des variables (texte de l'élève, en français);
   *   question  facultatif : la question posée dans le CES 2025, sous le GOA.
   */
  let { x, y, question = null } = $props();
  const coupe = (t, n) => {
    const mots = t.split(' ');
    const lignes = [''];
    for (const m of mots) {
      const l = lignes[lignes.length - 1];
      if (l && (l + ' ' + m).length > n) lignes.push(m);
      else lignes[lignes.length - 1] = l ? l + ' ' + m : m;
    }
    return lignes;
  };
  const LX = $derived(coupe(x, 20));
  const LY = $derived(coupe(y, 20));
</script>

<div class="c13g">
  <svg viewBox="0 0 1000 {question ? 250 : 250}" role="img" aria-label="{x} → {y}">
    <rect x="170" y="20" width="100" height="100" class="b" />
    <text x="220" y="88" class="l">X</text>
    <rect x="730" y="20" width="100" height="100" class="b" />
    <text x="780" y="88" class="l">Y</text>
    <line x1="282" y1="70" x2="700" y2="70" class="f" />
    <path d="M 690 52 L 722 70 L 690 88 Z" class="t" />
    {#each LX as l, i}<text x="220" y={160 + i * 38} class="n">{l}</text>{/each}
    {#each LY as l, i}<text x="780" y={160 + i * 38} class="n">{l}</text>{/each}
  </svg>
  {#if question}
    <p class="q"><span>La question posée (CES 2025)</span>« {question} »</p>
  {/if}
</div>

<style>
  .c13g { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 0.4em; }
  svg { width: 100%; height: auto; overflow: visible; }
  .b { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 5; }
  .l { font-size: 56px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .n { font-size: 34px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .f { stroke: var(--dk-encre); stroke-width: 6; }
  .t { fill: var(--dk-encre); }
  .q { margin: 0; font-size: 0.85em; line-height: 1.4; border-left: 6px solid var(--dk-accent); padding-left: 0.7em; max-width: 90%; }
  .q span { display: block; font-size: 0.7em; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; color: var(--dk-gris); }
</style>
