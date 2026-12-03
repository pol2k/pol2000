<script>
  /**
   * Comment éviter le biais : trois tuiles, une par clic. Les chiffres de
   * Geddes (1990) viennent de sa version de travail (eScholarship) : les pays
   * en développement de la Banque mondiale, 1960-1982, sauf quelques exclusions; pente légèrement
   * négative, r² = 0,07.
   */
  import { brancherTemps } from '../temps.js';

  let { biais = 'omise' } = $props();

  const V = {
    omise: [
      ['Dessiner le GOA de la relation', ''],
      ['Contrôler pour les variables qui affectent X et Y', ''],
      ['Tirer au sort', '']
    ],
    selection: [
      ['Prendre tous les cas, avec et sans Y', ''],
      ['Sinon, un échantillon aléatoire', ''],
      ['Ne jamais choisir ses cas selon Y', '']
    ],
    mesure: [
      ['Plusieurs questions plutôt qu’une', ''],
      ['Reprendre des questions déjà éprouvées', ''],
      ['Une erreur dans X tire le coefficient vers zéro', '']
    ],
    simultaneite: [
      ['Mesurer X avant Y', ''],
      ['Tirer X au sort', ''],
      ['Le dire dans les limites', '']
    ]
  };
  const t = V[biais];

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: t.length - 1, lire: () => e, ecrire: (v) => (e = v) });
  });
</script>

<div class="visuel c13e2" bind:this={hote}>
  {#each t as [titre, txt], i (i)}
    <div class="c13e2-tuile" class:c13e2-vu={e >= i}>
      <span class="c13e2-n">{i + 1}</span>
      <strong>{titre}</strong>
      {#if txt}<p>{txt}</p>{/if}
    </div>
  {/each}
</div>

<style>
  .c13e2 { width: 100%; display: grid; grid-template-columns: repeat(3, 1fr); gap: 1em; margin-top: 0.6em; align-items: stretch; }
  .c13e2-tuile { border: 3px solid var(--dk-encre); padding: 0.9em 1em; display: flex; flex-direction: column; gap: 0.5em; opacity: 0; transition: opacity 0.5s; }
  .c13e2-tuile.c13e2-vu { opacity: 1; }
  .c13e2-tuile:first-child { border-color: var(--dk-accent); }
  .c13e2-n { font-size: 2em; font-weight: 700; color: var(--dk-accent); line-height: 1; }
  .c13e2-tuile strong { font-size: 1.1em; line-height: 1.25; }
  .c13e2-tuile p { margin: 0; font-size: 0.85em; color: var(--dk-gris); line-height: 1.45; }
</style>
