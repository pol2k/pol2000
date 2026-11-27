<script>
  /**
   * Exercice « Quel biais ? » : une situation, les quatre biais en tuiles.
   * La salle répond, puis un clic allume la bonne tuile et donne la raison
   * en une phrase.
   *
   *   situation  la phrase à lire;
   *   reponse    'omise' | 'selection' | 'mesure' | 'simultaneite';
   *   raison     une phrase, montrée avec la réponse.
   */
  import { brancherTemps } from '../temps.js';
  import M13Glyphe from './M13Glyphe.svelte';

  let { situation = '', reponse = 'omise', raison = '' } = $props();

  const B = [
    { type: 'omise', nom: 'Variable omise' },
    { type: 'selection', nom: 'Sélection' },
    { type: 'mesure', nom: 'Mesure' },
    { type: 'simultaneite', nom: 'Simultanéité' }
  ];

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 1, lire: () => e, ecrire: (v) => (e = v) });
  });
</script>

<div class="visuel m13z" bind:this={hote}>
  <p class="situation">{situation}</p>
  <div class="tuiles">
    {#each B as b (b.type)}
      <div class="tuile" class:bonne={e >= 1 && b.type === reponse} class:autre={e >= 1 && b.type !== reponse}>
        <div class="gl"><M13Glyphe type={b.type} /></div>
        <strong>{b.nom}</strong>
      </div>
    {/each}
  </div>
  <p class="raison" class:vu={e >= 1}>{raison}</p>
</div>

<style>
  .m13z { width: 100%; display: flex; flex-direction: column; gap: 1em; margin-top: 0.6em; }
  .situation { margin: 0; font-size: 1.45em; line-height: 1.35; font-weight: 600; max-width: 30em; border-left: 6px solid var(--dk-accent); padding-left: 0.7em; }
  .tuiles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.2em; }
  .tuile { border: 3px solid var(--dk-encre); padding: 0.8em 1em; display: flex; flex-direction: column; align-items: center; gap: 0.4em; transition: opacity 0.4s, border-color 0.4s, background 0.4s; }
  .tuile .gl { width: 6em; }
  .tuile strong { font-size: 1.1em; }
  .tuile.bonne { border-color: var(--dk-accent); border-width: 6px; background: color-mix(in srgb, var(--dk-accent) 7%, var(--dk-fond)); }
  .tuile.bonne strong { color: var(--dk-accent); }
  .tuile.autre { opacity: 0.3; }
  .raison { margin: 0; font-size: 1.05em; line-height: 1.4; opacity: 0; transition: opacity 0.4s 0.3s; }
  .raison.vu { opacity: 1; }
  @media (prefers-reduced-motion: reduce) { .tuile, .raison { transition: none; } }
</style>
