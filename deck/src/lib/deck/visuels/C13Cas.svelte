<script>
  /**
   * Un vrai article publié dans une revue reconnue, pour chaque biais. Trois
   * temps : ce qu'ils ont trouvé, le problème, ce qu'on en retient.
   * Sources vérifiées le 2 décembre 2026 :
   *   omise     Messerli (2012), NEJM 367, 1562-1564 (23 pays, r = 0,791);
   *   selection Geddes (1990), Political Analysis 2, 131-150 (trois études
   *             retestées sur des cas choisis sans égard au résultat : les
   *             conclusions changent dans chaque cas, selon son résumé);
   *   mesure    Ansolabehere, Rodden et Snyder (2008), APSR 102(2), 215-232;
   *   simult.   Reinhart et Rogoff (2010), AER 100(2), 573-578 (44 pays,
   *             environ deux siècles; au-delà de 90 % du PIB, croissance
   *             médiane plus faible d'environ un point).
   */
  import { brancherTemps } from '../temps.js';

  let { biais = 'omise' } = $props();

  const CAS = {
    omise: {
      nom: 'variable omise', revue: 'New England Journal of Medicine', an: 2012,
      ref: 'Messerli, F. H. (2012). Chocolate consumption, cognitive function, and Nobel laureates. <em>New England Journal of Medicine</em>, <em>367</em>, 1562–1564.',
      t: [
        'Dans 23 pays : plus on mange de chocolat, plus il y a de prix Nobel par habitant.',
        'La richesse d’un pays agit sur les deux : on y mange plus de chocolat, et on y finance plus de recherche.',
        'L’auteur présentait ce lien comme une hypothèse à vérifier. Les médias l’ont repris comme une cause.'
      ]
    },
    selection: {
      nom: 'sélection', revue: 'Political Analysis', an: 1990,
      ref: 'Geddes, B. (1990). How the cases you choose affect the answers you get: Selection bias in comparative politics. <em>Political Analysis</em>, <em>2</em>, 131–150.',
      t: [
        'Des études réputées de politique comparée expliquaient la croissance rapide de certains pays en n’étudiant que des pays à croissance rapide.',
        'Geddes reprend trois de ces études avec des cas choisis sans regarder le résultat. Dans les trois, la conclusion change.',
        'Vous l’avez déjà vu à la séance 11 : Richard et Régimbal (2026), un échantillon de volontaires.'
      ]
    },
    mesure: {
      nom: 'mesure', revue: 'American Political Science Review', an: 2008,
      ref: 'Ansolabehere, S., Rodden, J., &amp; Snyder, J. M. (2008). The strength of issues: Using multiple measures to gauge preference stability, ideological constraint, and issue voting. <em>American Political Science Review</em>, <em>102</em>(2), 215–232.',
      t: [
        'Depuis Converse (1964), on disait que les électeurs ont des opinions instables, presque au hasard, sur les enjeux.',
        'Une seule question par enjeu contient beaucoup d’erreur de mesure. Avec la moyenne de plusieurs questions, les opinions sont stables.',
        'Et elles expliquent beaucoup mieux le vote. Une échelle, comme à la séance 9.'
      ]
    },
    simultaneite: {
      nom: 'simultanéité', revue: 'American Economic Review', an: 2010,
      ref: 'Reinhart, C. M., &amp; Rogoff, K. S. (2010). Growth in a time of debt. <em>American Economic Review</em>, <em>100</em>(2), 573–578.',
      t: [
        'Dans 44 pays, sur deux siècles : quand la dette publique dépasse 90 % du PIB, la croissance est plus faible.',
        'Une croissance faible fait aussi monter la dette. La flèche va peut-être dans les deux sens.',
        'Les auteurs disent ne pas avoir affirmé de cause. C’est pourtant comme une cause que le résultat a été repris, dans les débats sur l’austérité.'
      ]
    }
  };
  const c = CAS[biais];
  const ETI = ['Ce qu’ils ont trouvé', 'Le problème', 'Ce qu’on en retient'];

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: c.t.length - 1, lire: () => e, ecrire: (v) => (e = v) });
  });
</script>

<div class="visuel c13c" bind:this={hote}>
  <div class="c13c-revue">
    <span class="c13c-eti">Un vrai article · {c.nom}</span>
    <strong>{c.revue}</strong>
    <span class="c13c-an">{c.an}</span>
  </div>
  <div class="c13c-corps">
    {#each c.t as ligne, i (i)}
      <div class="c13c-ligne" class:c13c-vu={e >= i} class:c13c-r={i === 1}>
        <span class="c13c-eti">{ETI[i]}</span>
        <p>{ligne}</p>
      </div>
    {/each}
    <p class="c13c-ref" lang="en">{@html c.ref}</p>
  </div>
</div>

<style>
  .c13c { width: 100%; display: grid; grid-template-columns: 0.8fr 2fr; gap: 1.6em; align-items: start; margin-top: 0.4em; }
  .c13c-revue { display: flex; flex-direction: column; gap: 0.3em; border-left: 6px solid var(--dk-accent); padding: 0.4em 0 0.4em 0.8em; }
  .c13c-revue strong { font-size: 1.35em; line-height: 1.2; }
  .c13c-an { font-size: 2.2em; font-weight: 700; color: var(--dk-accent); line-height: 1; }
  .c13c-eti { font-size: 0.62em; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; color: var(--dk-gris); }
  .c13c-corps { display: flex; flex-direction: column; gap: 0.8em; }
  .c13c-ligne { opacity: 0; transition: opacity 0.5s; border-bottom: 2px solid var(--dk-filet); padding-bottom: 0.6em; }
  .c13c-ligne.c13c-vu { opacity: 1; }
  .c13c-ligne p { margin: 0.15em 0 0; font-size: 1.05em; font-weight: 700; line-height: 1.35; }
  .c13c-ligne.c13c-r p { color: var(--dk-accent); }
  .c13c-ref { margin: 0; font-size: 0.62em; color: var(--dk-gris); line-height: 1.45; }
</style>
