<script>
  /**
   * La même question, deux devis : Grodstein et al. (2000, Annals of
   * Internal Medicine), étude observationnelle avec contrôles, risque
   * relatif de 0,61 pour les problèmes coronariens; l'essai aléatoire du
   * WHI (2002, JAMA), 1,29 (1,02 à 1,63). Une explication probable :
   * Lawlor, Davey Smith et Ebrahim (2004, American Journal of Public Health,
   * 94, 2149-2154) : les femmes de milieux plus favorisés, depuis
   * l'enfance, prenaient plus souvent des hormones.
   *
   * Sans clic : tout est visible au repos; à l'entrée de la diapo, les deux
   * marques glissent depuis la ligne « aucun effet ».
   */
  let joue = $state(false);
  let hote = $state(null);
  $effect(() => {
    if (!hote || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver((vus) => (joue = vus[vus.length - 1].isIntersecting), { threshold: 0.5 });
    obs.observe(hote);
    return () => obs.disconnect();
  });
  const X = (rr) => 620 + ((rr - 0.4) / 1.2) * 700; // de 0,4 à 1,6, à droite des étiquettes
  const L = [
    { y: 150, qui: 'Avec des contrôles', src: 'Grodstein et al. (2000), étude observationnelle', rr: 0.61, cl: '' },
    { y: 320, qui: 'Avec le hasard', src: 'WHI (2002), essai aléatoire', rr: 1.29, cl: 'r' }
  ];
</script>

<div class="visuel c13h" class:joue bind:this={hote}>
  <svg viewBox="0 0 1400 440" role="img" aria-label="Les hormones et les problèmes coronariens. Étude observationnelle avec contrôles, Grodstein et al. 2000 : risque relatif 0,61, 39 % moins de risque. Essai aléatoire, WHI 2002 : 1,29, 29 % plus de risque.">
    <line x1={X(1)} y1="60" x2={X(1)} y2="400" class="c13h-un" />
    <text x={X(1)} y="40" class="c13h-ut">aucun effet</text>
    <text x={X(0.5)} y="425" class="c13h-cote">← les hormones protègent</text>
    <text x={X(1.5)} y="425" class="c13h-cote c13h-fin">les hormones nuisent →</text>
    {#each L as l, k (k)}
      <text x="20" y={l.y - 8} class="c13h-qui c13h-{l.cl}">{l.qui}</text>
      <text x="20" y={l.y + 22} class="c13h-src">{l.src}</text>
      <line x1={X(0.4)} y1={l.y} x2={X(1.6)} y2={l.y} class="c13h-axe" />
      <g class="c13h-marque" style="--dx: {X(1) - X(l.rr)}px; --k: {k}">
        <circle cx={X(l.rr)} cy={l.y} r="16" class="c13h-pt c13h-{l.cl}" />
        <text x={k === 0 ? X(l.rr) + 20 : 1400} y={l.y - 30} class="c13h-v c13h-fin2 c13h-{l.cl}">{k === 0 ? '0,61 : 39 % moins de risque' : '1,29 : 29 % plus de risque'}</text>
      </g>
    {/each}
  </svg>
  <p class="c13h-legende">Même question, deux devis. Les contrôles n’ont pas suffi : le hasard a renversé le résultat.</p>
  <p class="c13h-cap">Une explication probable : les femmes de milieux plus favorisés, depuis l’enfance, prenaient plus souvent des hormones (Lawlor, Davey Smith et Ebrahim, 2004, American Journal of Public Health). L’essai porte sur la combinaison œstrogène et progestatif.</p>
</div>

<style>
  .c13h { width: 100%; display: flex; flex-direction: column; gap: 0.4em; }
  svg { width: 100%; height: auto; max-height: 52vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .c13h-un { stroke: var(--dk-encre); stroke-width: 3; stroke-dasharray: 8 6; }
  .c13h-ut { font-size: 22px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .c13h-cote { font-size: 20px; text-anchor: middle; fill: var(--dk-gris); }
  .c13h-fin { text-anchor: middle; }
  .c13h-axe { stroke: var(--dk-filet); stroke-width: 3; }
  .c13h-qui { font-size: 26px; font-weight: 700; fill: var(--dk-encre); }
  .c13h-qui.c13h-r { fill: var(--dk-accent); }
  .c13h-src { font-size: 18px; fill: var(--dk-gris); }
  .c13h-pt { fill: var(--dk-encre); }
  .c13h-pt.c13h-r { fill: var(--dk-accent); }
  .c13h-v { font-size: 24px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .c13h-v.c13h-r { fill: var(--dk-accent); }
  .c13h-v.c13h-fin2 { text-anchor: end; }
  .joue .c13h-marque { animation: c13h-glisse 0.9s ease-out both; animation-delay: calc(var(--k) * 1.2s + 0.3s); }
  @keyframes c13h-glisse { from { transform: translateX(var(--dx)); opacity: 0; } 30% { opacity: 1; } to { transform: none; opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { .joue .c13h-marque { animation: none; } }
  .c13h-legende { margin: 0; font-size: 0.95em; font-weight: 700; }
  .c13h-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); line-height: 1.45; }
</style>
