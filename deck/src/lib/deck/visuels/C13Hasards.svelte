<script>
  /**
   * Deux usages du hasard, à ne pas confondre (question du professeur, le
   * 2 décembre) : un échantillon aléatoire décide QUI EST DANS L'ÉTUDE
   * (contre la sélection); tirer X au sort décide QUI REÇOIT X (une
   * expérience, contre la variable omise et la simultanéité). Deux tuiles,
   * un clic chacune.
   */
  import { brancherTemps } from '../temps.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 1, lire: () => e, ecrire: (v) => (e = v) });
  });
</script>

<div class="visuel c13z2" bind:this={hote}>
  <div class="c13z2-t" class:vu={e >= 0}>
    <span class="c13z2-eti">Un échantillon aléatoire</span>
    <strong>Le hasard choisit qui est dans l’étude</strong>
    <p>On tire au hasard les personnes à interroger. L’échantillon ressemble à la population.</p>
    <p class="c13z2-contre">Contre le biais de sélection</p>
  </div>
  <div class="c13z2-t c13z2-r" class:vu={e >= 1}>
    <span class="c13z2-eti">Tirer X au sort : une expérience</span>
    <strong>Le hasard choisit qui reçoit X</strong>
    <p>Le chercheur décide X à pile ou face : une lettre, un abonnement au journal, un médicament.</p>
    <p class="c13z2-contre">Contre la variable omise et la simultanéité</p>
  </div>
</div>

<style>
  .c13z2 { width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 1.2em; margin-top: 0.6em; }
  .c13z2-t { border: 3px solid var(--dk-encre); padding: 1em 1.1em; display: flex; flex-direction: column; gap: 0.5em; opacity: 0; transition: opacity 0.5s; }
  .c13z2-t.vu { opacity: 1; }
  .c13z2-t.c13z2-r { border-color: var(--dk-accent); }
  .c13z2-eti { font-size: 0.62em; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; color: var(--dk-gris); }
  .c13z2-t strong { font-size: 1.25em; line-height: 1.25; }
  .c13z2-r strong { color: var(--dk-accent); }
  .c13z2-t p { margin: 0; font-size: 0.9em; color: var(--dk-gris); line-height: 1.45; }
  .c13z2-t p.c13z2-contre { color: var(--dk-encre); font-weight: 700; margin-top: 0.3em; }
</style>
