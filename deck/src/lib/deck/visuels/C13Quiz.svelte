<script>
  /**
   * « Quel biais ? » : cinq cas, un clic pour le cas, un clic pour la
   * réponse et sa raison. Les cas viennent de l'ancienne séance 13 (les
   * biais), jamais montrée en classe.
   */
  import { brancherTemps } from '../temps.js';

  const NOMS = { omise: 'Variable omise', selection: 'Sélection', mesure: 'Mesure', simultaneite: 'Simultanéité' };
  const CAS = [
    { s: 'Les pays où l’on mange le plus de chocolat comptent plus de prix Nobel par habitant.', r: 'omise',
      p: 'La richesse d’un pays agit sur les deux : on y mange plus de chocolat, et on y finance plus de recherche.' },
    { s: 'Les personnes qui suivent beaucoup les nouvelles s’intéressent plus à la politique.', r: 'simultaneite',
      p: 'Les nouvelles nourrissent l’intérêt, et l’intérêt pousse à suivre les nouvelles.' },
    { s: 'Un parti met un sondage sur son site : « Appuyez-vous notre chef ? » Presque tout le monde répond oui.', r: 'selection',
      p: 'Les personnes qui visitent le site d’un parti et prennent le temps de répondre ne ressemblent pas à l’électorat.' },
    { s: 'On mesure le cynisme politique (X) avec une seule question. Son effet sur la participation paraît faible.', r: 'mesure',
      p: 'Une erreur dans X tire le coefficient vers zéro. Une échelle de plusieurs questions ferait mieux.' },
    { s: 'On lit dix articles publiés sur un programme d’aide aux devoirs. Les dix trouvent un effet.', r: 'selection',
      p: 'Les études sans effet sont moins souvent publiées. On ne voit que celles qui ont passé la porte de la revue.' }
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
  {#key k}<p class="c13z-cas">{c.s}</p>{/key}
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
  .c13z-cas { margin: 0; font-size: 1.25em; font-weight: 700; line-height: 1.35; min-height: 2.7em; }
  .c13z-choix { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.6em; }
  .c13z-puce { border: 3px solid var(--dk-encre); padding: 0.55em 0.4em; text-align: center; font-weight: 700; font-size: 0.85em; transition: background 0.4s, color 0.4s, opacity 0.4s; }
  .c13z-bon { background: var(--dk-accent); border-color: var(--dk-accent); color: white; }
  .c13z-eteint { opacity: 0.3; }
  .c13z-pourquoi { margin: 0; font-size: 0.95em; color: var(--dk-gris); line-height: 1.45; min-height: 2.9em; opacity: 0; transition: opacity 0.5s; }
  .c13z-pourquoi.c13z-vu { opacity: 1; }
</style>
