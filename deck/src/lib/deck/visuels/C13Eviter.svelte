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
      ['Contrôler la variable', 'Si elle est mesurée, l’ajouter à la régression. Si elle ne change pas dans le temps, comparer chaque cas avec lui-même, comme Acemoglu et ses collègues.'],
      ['Dessiner son GOA d’abord', 'Pour trouver ce qui agit à la fois sur X et sur Y, avant de choisir ses contrôles (séance 11).'],
      ['Tirer X au sort', 'Le chercheur décide qui reçoit X, à pile ou face : une expérience. Impossible pour la richesse d’un pays, possible pour une lettre ou un journal.']
    ],
    selection: [
      ['Prendre tous les cas', 'Pas seulement les cas où le résultat s’est produit. Pour Pape : toutes les occupations, avec et sans attentats.'],
      ['Ou un échantillon aléatoire', 'Trop de cas pour tous les étudier ? Les tirer au hasard. Personne ne choisit qui entre dans l’étude.'],
      ['Ne jamais choisir ses cas selon Y', 'Étudier seulement des attentats, seulement des pays qui ont réussi, seulement les répondants intéressés : c’est choisir selon Y.']
    ],
    mesure: [
      ['Plusieurs questions plutôt qu’une', 'Une échelle, comme à la séance 9. C’est ce qu’ont fait Ansolabehere, Rodden et Snyder.'],
      ['Des questions déjà éprouvées', 'Reprendre les questions d’études reconnues, comme le CES, plutôt qu’en inventer une.'],
      ['Savoir ce que fait l’erreur', 'Une erreur dans X tire le coefficient vers zéro. Une erreur dans Y le rend seulement moins précis.']
    ],
    simultaneite: [
      ['Mesurer X avant Y', 'X doit s’être produit, et avoir été mesuré, avant Y. Dans le CES : X à la vague 1, pendant la campagne. Y à la vague 2, après l’élection.'],
      ['Tirer X au sort', 'Le chercheur décide X à pile ou face. Gerber, Karlan et Bergan (2009) donnent des abonnements au Washington Post ou au Washington Times à des ménages tirés au hasard : lire le journal ne dépend plus de l’intérêt.'],
      ['Le dire', 'Si Y peut agir sur X, l’écrire dans les limites de votre travail. Pour la dette d’un pays, aucun tirage n’est possible.']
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
      <p>{txt}</p>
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
