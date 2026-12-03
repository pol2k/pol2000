<script>
  /**
   * « Quel biais ? » : cinq cas, chacun sa question de recherche en GOA, un
   * clic pour le cas, un clic pour la réponse et sa raison. Les cas viennent de l'ancienne séance 13 (les
   * biais), jamais montrée en classe.
   */
  import { brancherTemps } from '../temps.js';
  import C13MiniGoa from './C13MiniGoa.svelte';

  const NOMS = { omise: 'Variable omise', selection: 'Sélection', mesure: 'Mesure', simultaneite: 'Simultanéité' };
  // Chaque cas : sa question de recherche en GOA (x → y), ce qu'on trouve
  // (f), la réponse (r) et sa raison (p). Le cynisme : la vraie question du
  // CES 2025 (pes25_populism_3), celle de l'atelier.
  const CAS = [
    { x: 'Déjeuner tous les matins', y: 'Notes à l’école', r: 'omise',
      f: 'Les élèves qui déjeunent tous les matins ont de meilleures notes.',
      p: 'Le milieu familial agit sur les deux : déjeuner tous les matins, et réussir à l’école.' },
    { x: 'Suivre les nouvelles', y: 'Intérêt pour la politique', r: 'simultaneite',
      f: 'Les personnes qui suivent beaucoup les nouvelles s’intéressent plus à la politique.',
      p: 'Les nouvelles nourrissent l’intérêt, et l’intérêt pousse à suivre les nouvelles.' },
    { x: 'Dépenses de campagne', y: 'Être élu', r: 'selection',
      f: 'On étudie seulement les candidats élus. Tous ont beaucoup dépensé.',
      p: 'Les cas sont choisis selon Y. Il manque les candidats qui ont beaucoup dépensé et qui ont perdu.' },
    { x: 'Cynisme politique', y: 'Aller voter', r: 'mesure',
      q: 'La plupart des politiciens ne se soucient pas des gens.',
      f: 'Le cynisme est mesuré avec cette seule question. Son lien avec le vote paraît faible.',
      p: 'Une erreur dans X tire le coefficient vers zéro. Une échelle de plusieurs questions ferait mieux.' },
    { x: 'Programme d’aide aux devoirs', y: 'Notes à l’école', r: 'selection',
      f: 'On lit dix articles publiés sur ce programme. Les dix trouvent un effet.',
      p: 'Les études sans effet sont moins souvent publiées.' }
  ];

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: CAS.length * 2 - 1, lire: () => e, ecrire: (v) => (e = v) });
  });
  const k = $derived(Math.floor(e / 2));
  const rep = $derived(e % 2 === 1);
  const c = $derived(CAS[k]);
</script>

<div class="visuel c13z" bind:this={hote}>
  <p class="c13z-n">Cas {k + 1} de {CAS.length}</p>
  {#key k}
    <div class="c13z-goa"><C13MiniGoa x={c.x} y={c.y} question={c.q ?? null} /></div>
    <p class="c13z-cas">{c.f}</p>
  {/key}
  <div class="c13z-choix">
    {#each Object.entries(NOMS) as [cle, nom] (cle)}
      <span class="c13z-puce" class:c13z-bon={rep && c.r === cle} class:c13z-eteint={rep && c.r !== cle}>{nom}</span>
    {/each}
  </div>
  <p class="c13z-pourquoi" class:c13z-vu={rep}>{c.p}</p>
</div>

<style>
  .c13z { width: 100%; display: flex; flex-direction: column; gap: 0.7em; max-width: 52em; margin: 0.4em auto 0; }
  .c13z-n { margin: 0; font-size: 0.62em; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; color: var(--dk-gris); }
  .c13z-goa { width: 62%; margin: 0 auto; }
  .c13z-cas { margin: 0; font-size: 1em; font-weight: 600; line-height: 1.35; }
  .c13z-choix { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.6em; }
  .c13z-puce { border: 3px solid var(--dk-encre); padding: 0.55em 0.4em; text-align: center; font-weight: 700; font-size: 0.85em; transition: background 0.4s, color 0.4s, opacity 0.4s; }
  .c13z-bon { background: var(--dk-accent); border-color: var(--dk-accent); color: white; }
  .c13z-eteint { opacity: 0.3; }
  .c13z-pourquoi { margin: 0; font-size: 0.95em; color: var(--dk-gris); line-height: 1.45; min-height: 2.9em; opacity: 0; transition: opacity 0.5s; }
  .c13z-pourquoi.c13z-vu { opacity: 1; }
</style>
