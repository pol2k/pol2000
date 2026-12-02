<script>
  /**
   * Le pont entre le problème fondamental et le travail final : ce que
   * « contrôler » règle, et ce que le hasard règle. Deux façons de rendre
   * deux groupes comparables.
   *
   *   0  les deux lignes : ce qu'on a mesuré, ce qu'on n'a pas mesuré;
   *   1  la régression avec contrôles : égal pour le mesuré, pas pour le reste;
   *   2  le tirage au sort : égal pour les deux, en moyenne.
   */
  import { brancherTemps } from '../temps.js';

  const LEG = [
    'Pour comparer deux groupes, il faut qu’ils se ressemblent. Sur quoi ?',
    'Une régression avec contrôles rend égal ce qu’on a mesuré. Pas le reste.',
    'Le hasard rend les groupes semblables sur tout, en moyenne, même sur ce qu’on n’a pas mesuré.'
  ];

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: LEG.length - 1, lire: () => e, ecrire: (v) => (e = v) });
  });
</script>

<div class="visuel c13k" bind:this={hote}>
  <div class="c13k-grille">
    <div></div>
    <div class="c13k-tete" class:vu={e >= 1}>Une régression<br />avec contrôles</div>
    <div class="c13k-tete c13k-r" class:vu={e >= 2}>Un tirage<br />au sort</div>

    <div class="c13k-ligne">
      <strong>Ce qu’on a mesuré</strong>
      <span>l’âge, le sexe, la scolarité…</span>
    </div>
    <div class="c13k-case c13k-oui" class:vu={e >= 1}><b>✓</b>rendu égal</div>
    <div class="c13k-case c13k-oui c13k-rr" class:vu={e >= 2}><b>✓</b>égal, en moyenne</div>

    <div class="c13k-ligne">
      <strong>Ce qu’on n’a pas mesuré</strong>
      <span>la curiosité, la famille, l’humeur du jour…</span>
    </div>
    <div class="c13k-case c13k-non" class:vu={e >= 1}><b>✗</b>reste inégal</div>
    <div class="c13k-case c13k-oui c13k-rr" class:vu={e >= 2}><b>✓</b>égal, en moyenne</div>
  </div>
  <p class="c13k-legende"><b>{e + 1}</b>{LEG[e]}</p>
</div>

<style>
  .c13k { width: 100%; display: flex; flex-direction: column; gap: 0.6em; }
  .c13k-grille { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 0.6em 1.2em; align-items: stretch; max-width: 58em; margin: 0.4em auto 0; width: 100%; }
  .c13k-tete { font-weight: 700; font-size: 1.05em; text-align: center; padding-bottom: 0.4em; border-bottom: 3px solid var(--dk-encre); opacity: 0; transition: opacity 0.5s; }
  .c13k-tete.c13k-r { color: var(--dk-accent); border-color: var(--dk-accent); }
  .c13k-ligne { display: flex; flex-direction: column; justify-content: center; gap: 0.25em; padding: 0.8em 0; border-bottom: 2px solid var(--dk-filet); }
  .c13k-ligne strong { font-size: 1.05em; }
  .c13k-ligne span { font-size: 0.8em; color: var(--dk-gris); }
  .c13k-case { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.15em; font-size: 0.85em; border: 3px solid var(--dk-encre); background: var(--dk-fond); opacity: 0; transition: opacity 0.5s; padding: 0.5em; }
  .c13k-case b { font-size: 2.2em; line-height: 1; }
  .c13k-non { border-style: dashed; border-color: var(--dk-gris-2); color: var(--dk-gris); }
  .c13k-rr { border-color: var(--dk-accent); color: var(--dk-accent); }
  .vu { opacity: 1; }

  .c13k-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .c13k-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
</style>
