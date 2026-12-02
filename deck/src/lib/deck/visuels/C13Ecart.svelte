<script>
  /**
   * Le problème fondamental en une figure : l'écart entre deux groupes
   * contient l'effet et la différence de départ. Mêmes six personnes que
   * C13Mondes; chiffres de src/lib/data/seance13c.js.
   *
   *   0  l'en-tête : écart = effet + différence de départ;
   *   1  chacun choisit : 5 = 2 + 3;
   *   2  à pile ou face : 2 = 2 + 0, en moyenne.
   */
  import { brancherTemps } from '../temps.js';
  import { SIX } from '$lib/data/seance13c.js';

  const LEG = [
    'L’écart entre deux groupes contient deux choses : l’effet, et la différence qui existait déjà au départ.',
    `Quand chacun choisit, les plus intéressés vont à l’université. Ils avaient ${SIX.depart} points d’avance au départ.`,
    'À pile ou face, les groupes sont pareils au départ, en moyenne. L’écart devient l’effet.'
  ];

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: LEG.length - 1, lire: () => e, ecrire: (v) => (e = v) });
  });
</script>

<div class="visuel c13e" bind:this={hote}>
  <div class="c13e-grille">
    <div></div>
    <div class="c13e-tete">l’écart entre<br />les groupes</div>
    <div class="c13e-op">=</div>
    <div class="c13e-tete c13e-r">l’effet</div>
    <div class="c13e-op">+</div>
    <div class="c13e-tete">la différence<br />de départ</div>

    <div class="c13e-lab" class:vu={e >= 1}>Chacun choisit</div>
    <div class="c13e-n" class:vu={e >= 1}>{SIX.est_choix}</div>
    <div class="c13e-op" class:vu={e >= 1}>=</div>
    <div class="c13e-n c13e-r" class:vu={e >= 1}>{SIX.vrai}</div>
    <div class="c13e-op" class:vu={e >= 1}>+</div>
    <div class="c13e-n" class:vu={e >= 1}>{SIX.depart}</div>

    <div class="c13e-lab" class:vu={e >= 2}>À pile ou face</div>
    <div class="c13e-n" class:vu={e >= 2}>{SIX.vrai}</div>
    <div class="c13e-op" class:vu={e >= 2}>=</div>
    <div class="c13e-n c13e-r" class:vu={e >= 2}>{SIX.vrai}</div>
    <div class="c13e-op" class:vu={e >= 2}>+</div>
    <div class="c13e-n" class:vu={e >= 2}>0<small>en moyenne</small></div>
  </div>
  <p class="c13e-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="c13e-cap">Les six personnes de l’exemple fictif · la différence de départ, c’est le «&#8239;biais de sélection&#8239;» d’Arel-Bundock (2021), chapitre 9</p>
</div>

<style>
  .c13e { width: 100%; display: flex; flex-direction: column; gap: 0.6em; }
  .c13e-grille { display: grid; grid-template-columns: 1.3fr 1fr 0.35fr 1fr 0.35fr 1fr; align-items: center; justify-items: center; row-gap: 0.5em; max-width: 60em; width: 100%; margin: 0.6em auto 0; }
  .c13e-tete { font-weight: 700; font-size: 0.95em; text-align: center; line-height: 1.25; padding-bottom: 0.4em; border-bottom: 3px solid var(--dk-encre); width: 100%; }
  .c13e-tete.c13e-r { color: var(--dk-accent); border-color: var(--dk-accent); }
  .c13e-op { font-size: 2.2em; font-weight: 700; color: var(--dk-gris); }
  .c13e-lab { justify-self: start; font-weight: 700; font-size: 1.05em; }
  .c13e-n { font-size: 3.2em; font-weight: 700; line-height: 1.1; display: flex; flex-direction: column; align-items: center; }
  .c13e-n small { font-size: 0.25em; font-weight: 600; color: var(--dk-gris); }
  .c13e-r { color: var(--dk-accent); }
  .c13e-lab, .c13e-n, .c13e-grille > .c13e-op:not(:nth-child(3)):not(:nth-child(5)) { opacity: 0; transition: opacity 0.5s; }
  .c13e-grille > .vu { opacity: 1 !important; }

  .c13e-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .c13e-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13e-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
</style>
