<script>
  /**
   * Les quatre biais (Arel-Bundock 2021, ch. 8 à 11), quatre tuiles avec
   * leur dessin (M13Glyphe).
   *
   *   bilan  false : l'ordre du jour, tout visible, sans clic;
   *          true  : le bilan. Un clic par tuile : ce que le biais fait à
   *                  l'estimé, et quoi faire dans un travail.
   */
  import { brancherTemps } from '../temps.js';
  import M13Glyphe from './M13Glyphe.svelte';

  let { bilan = false } = $props();

  const B = [
    { type: 'omise', nom: 'Variable omise', q: 'Une variable agit sur X et sur Y, hors du modèle.',
      effet: 'Trop haut ou trop bas, selon les signes.', faire: 'La contrôler. Sinon, dire le sens probable du biais.' },
    { type: 'selection', nom: 'Sélection', q: 'Des cas manquent, pour une raison liée à X ou à Y.',
      effet: 'Ne vaut plus pour la population visée.', faire: 'Dire qui manque, et à qui on peut généraliser.' },
    { type: 'mesure', nom: 'Mesure', q: 'On mesure X ou Y avec des erreurs.',
      effet: 'Une erreur dans X tire l’estimé vers zéro.', faire: 'Plusieurs questions plutôt qu’une (séance 9).' },
    { type: 'simultaneite', nom: 'Simultanéité', q: 'X agit sur Y, et Y agit sur X.',
      effet: 'On ne sait pas quelle part va dans quel sens.', faire: 'Mesurer X avant Y. Une expérience (séance 14).' }
  ];

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote || !bilan) return;
    e = 0;
    return brancherTemps(hote, { total: B.length, lire: () => e, ecrire: (v) => (e = v) });
  });
</script>

<div class="visuel m13q" class:bilan bind:this={hote}>
  {#each B as b, i (b.type)}
    <div class="tuile" class:vu={!bilan || e >= i + 1} class:entete={bilan}>
      <div class="haut">
        <span class="num">{i + 1}</span>
        <div class="gl"><M13Glyphe type={b.type} /></div>
      </div>
      <strong>{b.nom}</strong>
      {#if !bilan}
        <span class="q">{b.q}</span>
      {:else}
        <span class="eti">l’estimé</span>
        <span class="r">{b.effet}</span>
        <span class="eti">que faire</span>
        <span class="r">{b.faire}</span>
      {/if}
    </div>
  {/each}
</div>

<style>
  .m13q { width: 100%; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.2em; margin-top: 1em; }
  .tuile { border-top: 4px solid var(--dk-encre); padding-top: 0.6em; display: flex; flex-direction: column; gap: 0.35em; }
  .bilan .tuile .r, .bilan .tuile .eti { opacity: 0; transition: opacity 0.4s; }
  .bilan .tuile.vu .r, .bilan .tuile.vu .eti { opacity: 1; }
  .haut { display: flex; align-items: center; justify-content: space-between; gap: 0.6em; }
  .num { font-size: 2.2em; font-weight: 700; line-height: 1; color: var(--dk-accent); }
  .gl { width: 5.2em; }
  strong { font-size: 1.25em; line-height: 1.25; }
  .q { font-size: 0.9em; color: var(--dk-gris); line-height: 1.35; }
  .eti { font-size: 0.6em; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; color: var(--dk-gris); margin-top: 0.4em; }
  .r { font-size: 0.85em; line-height: 1.35; font-weight: 600; }
  @media (prefers-reduced-motion: reduce) { .bilan .tuile .r, .bilan .tuile .eti { transition: none; } }
</style>
