<script>
  /**
   * L'échelle de crédibilité : quatre barreaux, du bas vers le haut, une
   * flèche « plus crédible » à gauche. Synthèse de la séance 13, d'après
   * Arel-Bundock (2021), partie III.
   *
   *   0  le premier barreau : une corrélation;
   *   1  une régression avec contrôles;
   *   2  une quasi-expérience (expérience naturelle, discontinuité, effets
   *      fixes, doubles différences);
   *   3  une expérience aléatoire.
   *   4  (avec ici) un repère rouge « votre travail final » à côté de la
   *      régression avec contrôles : écrire « est associé à », pas
   *      « cause ».
   *
   *   ici    true : ajoute le temps 4 (le repère du travail final)
   *   tout   true : tout est visible d'emblée, sans clic (le repère aussi,
   *          si ici)
   */
  import { brancherTemps } from '../temps.js';

  let { ici = false, tout = false } = $props();

  const B = [
    { t: 'Une corrélation', g: 'deux variables bougent ensemble' },
    { t: 'Une régression avec contrôles', g: 'on retient les variables qu’on a mesurées' },
    { t: 'Une quasi-expérience', g: 'expérience naturelle, discontinuité, effets fixes, doubles différences' },
    { t: 'Une expérience aléatoire', g: 'le hasard choisit le groupe' }
  ];

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote || tout) return;
    e = 0;
    return brancherTemps(hote, { total: B.length - 1 + (ici ? 1 : 0), lire: () => e, ecrire: (v) => (e = v) });
  });

  const ARIA = $derived(
    'Une échelle de crédibilité, du bas vers le haut : une corrélation, une régression avec contrôles, une quasi-expérience, une expérience aléatoire.' +
    (ici ? ' Votre travail final est au deuxième barreau, la régression avec contrôles : écrivez « est associé à », pas « cause ».' : '')
  );

  // Barreaux, du bas (i = 0) vers le haut.
  const Yb = (i) => 500 - i * 135;
  const G = 150;
  const D = 290;
</script>

<div class="visuel c13e" bind:this={hote}>
  <svg viewBox="0 0 1400 580" role="img" aria-label={ARIA}>
    <!-- la flèche -->
    <line x1="70" y1="550" x2="70" y2="50" class="c13e-fl" />
    <path d="M 52 74 L 70 40 L 88 74 Z" class="c13e-pointe" />
    <text x="40" y="300" class="c13e-fl-t" transform="rotate(-90 40 300)">plus crédible</text>

    <!-- les montants -->
    <line x1={G} y1="30" x2={G} y2="560" class="c13e-montant" />
    <line x1={D} y1="30" x2={D} y2="560" class="c13e-montant" />

    {#each B as b, i (b.t)}
      <g class="c13e-b" class:c13e-vu={tout || e >= i}>
        <line x1={G} y1={Yb(i)} x2={D} y2={Yb(i)} class="c13e-barreau" class:c13e-rouge={ici && i === 1 && (tout || e >= B.length)} />
        <text x="330" y={Yb(i) - 6} class="c13e-t">{b.t}</text>
        <text x="330" y={Yb(i) + 28} class="c13e-g">{b.g}</text>
      </g>
    {/each}

    {#if ici}
      <g class="c13e-ici" class:c13e-vu={tout || e >= B.length}>
        <path d="M 900 {Yb(1) - 14} L 960 {Yb(1) - 14}" class="c13e-ici-l" />
        <path d="M 920 {Yb(1) - 32} L 900 {Yb(1) - 14} L 920 {Yb(1) + 4}" class="c13e-ici-l" />
        <text x="980" y={Yb(1) - 4} class="c13e-ici-t">votre travail final</text>
        <text x="980" y={Yb(1) + 30} class="c13e-ici-g">écrivez « est associé à »,</text>
        <text x="980" y={Yb(1) + 58} class="c13e-ici-g">pas « cause »</text>
      </g>
    {/if}
  </svg>
</div>

<style>
  .c13e { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 60vh; overflow: visible; }
  text { font-family: var(--dk-mono); }

  .c13e-fl { stroke: var(--dk-encre); stroke-width: 4; }
  .c13e-pointe { fill: var(--dk-encre); }
  .c13e-fl-t { font-size: 24px; font-weight: 700; fill: var(--dk-encre); text-anchor: middle; }

  .c13e-montant { stroke: var(--dk-encre); stroke-width: 6; }
  .c13e-barreau { stroke: var(--dk-encre); stroke-width: 8; transition: stroke 0.4s; }
  .c13e-barreau.c13e-rouge { stroke: var(--dk-accent); }

  .c13e-b, .c13e-ici { opacity: 0; transition: opacity 0.4s; }
  .c13e-b.c13e-vu, .c13e-ici.c13e-vu { opacity: 1; }
  .c13e-t { font-size: 30px; font-weight: 700; fill: var(--dk-encre); }
  .c13e-g { font-size: 21px; fill: var(--dk-gris); }

  .c13e-ici-l { fill: none; stroke: var(--dk-accent); stroke-width: 5; stroke-linejoin: miter; }
  .c13e-ici-t { font-size: 28px; font-weight: 700; fill: var(--dk-accent); }
  .c13e-ici-g { font-size: 22px; font-weight: 600; fill: var(--dk-accent); }

  @media (prefers-reduced-motion: reduce) {
    .c13e-b, .c13e-ici, .c13e-barreau { transition: none; }
  }
</style>
