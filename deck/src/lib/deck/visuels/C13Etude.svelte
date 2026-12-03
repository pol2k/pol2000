<script>
  /**
   * Une vraie étude, présentée comme un devis de recherche, puis « Qu'est-ce
   * qui cloche ? », puis la réponse : la ligne fautive passe au rouge.
   *
   *   temps 0 à 3  les quatre lignes du devis, une à la fois;
   *         4      « Qu'est-ce qui cloche ? »;
   *         5      la réponse, le biais nommé.
   *
   * Sources vérifiées le 2 décembre 2026 :
   *   omise     Messerli (2012), NEJM 367, 1562-1564 : 23 pays, r = 0,791,
   *             les prix Nobel comme mesure des capacités cognitives;
   *   selection la thèse et les cinq pays tels que Geddes (1990, Political
   *             Analysis 2, 131-150; version de travail sur eScholarship) les
   *             présente; la citation de Chalmers Johnson (1987), p. 149,
   *             est celle que Geddes rapporte;
   *   mesure    Converse (1964), le panel ANES 1956-1958-1960; puis
   *             Ansolabehere, Rodden et Snyder (2008), APSR 102(2);
   *   simult.   Reinhart et Rogoff (2010), AER 100(2), 573-578 : 44 pays,
   *             environ deux siècles, quatre catégories de dette; au-delà de
   *             90 %, croissance médiane plus faible d'environ un point.
   */
  import { brancherTemps } from '../temps.js';

  let { biais = 'omise' } = $props();

  const E = {
    omise: {
      revue: 'New England Journal of Medicine', an: 2012, qui: 'Messerli (2012)',
      lignes: [
        ['La question', 'Le chocolat rend-il plus intelligent ?'],
        ['Les données', '23 pays. Le chocolat mangé par habitant. Les prix Nobel par 10 millions d’habitants, comme mesure de l’intelligence d’un pays.'],
        ['Le résultat', 'Une corrélation de 0,79 : plus un pays mange de chocolat, plus il a de prix Nobel.'],
        ['La conclusion', 'Le chocolat pourrait améliorer les capacités cognitives. L’auteur parle d’une hypothèse à tester.']
      ],
      fautive: 2,
      reponse: 'Une variable omise : la richesse du pays. Les pays riches mangent plus de chocolat, et ils financent plus de recherche.'
    },
    selection: {
      revue: 'Cornell University Press', an: 1987, qui: 'Chalmers Johnson (1987), et d’autres',
      lignes: [
        ['La question', 'Pourquoi certains pays en développement croissent-ils plus vite que d’autres ?'],
        ['Les cas étudiés', 'Les pays qui ont réussi : Taïwan, la Corée du Sud, Singapour, le Brésil, le Mexique.'],
        ['Ce qu’ils observent', 'Tous contrôlent les syndicats et empêchent les grèves.'],
        ['La conclusion', 'Réprimer les syndicats favorise la croissance. Des syndicats faibles seraient « un véritable avantage comparatif ».']
      ],
      fautive: 1,
      reponse: 'Un biais de sélection : les cas sont choisis selon le résultat, seulement des pays qui ont réussi. Et les pays qui répriment autant leurs syndicats, mais qui n’ont pas réussi ?'
    },
    mesure: {
      revue: 'Ideology and Discontent', an: 1964, qui: 'Converse (1964)',
      lignes: [
        ['La question', 'Les électeurs ont-ils de vraies opinions sur les enjeux politiques ?'],
        ['Les données', 'Les mêmes personnes, interrogées en 1956, en 1958 et en 1960. Une question par enjeu, la même chaque fois.'],
        ['Le résultat', 'D’une fois à l’autre, beaucoup de réponses changent.'],
        ['La conclusion', 'La plupart des gens n’ont pas de vraie opinion. Ils répondent presque au hasard.']
      ],
      fautive: 1,
      reponse: 'Un biais de mesure : une seule question par enjeu, et chaque réponse contient beaucoup d’erreur. Avec plusieurs questions, les opinions sont stables (Ansolabehere, Rodden et Snyder, 2008).'
    },
    simultaneite: {
      revue: 'American Economic Review', an: 2010, qui: 'Reinhart et Rogoff (2010)',
      lignes: [
        ['La question', 'La dette publique ralentit-elle la croissance ?'],
        ['Les données', '44 pays, environ deux siècles. Chaque année est classée selon la dette : moins de 30 %, 30 à 60 %, 60 à 90 %, plus de 90 % du PIB.'],
        ['Le résultat', 'Au-delà de 90 %, la croissance médiane est plus faible d’environ un point.'],
        ['La conclusion reprise', 'Trop de dette freine la croissance. Le résultat est cité dans les débats sur l’austérité.']
      ],
      fautive: 3,
      reponse: 'Un biais de simultanéité : une croissance faible fait aussi monter la dette. Qui cause qui ?'
    }
  };
  const d = E[biais];
  const T = d.lignes.length + 1; // dernier temps : la réponse

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: T, lire: () => e, ecrire: (v) => (e = v) });
  });
</script>

<div class="visuel c13t" bind:this={hote}>
  <div class="c13t-src">
    <span class="c13t-eti">Une vraie étude</span>
    <strong>{d.revue}</strong>
    <span class="c13t-an">{d.an}</span>
    <span class="c13t-qui">{d.qui}</span>
  </div>
  <div class="c13t-corps">
    {#each d.lignes as [eti, txt], i (i)}
      <div class="c13t-ligne" class:c13t-vu={e >= i} class:c13t-faute={e >= T && i === d.fautive}>
        <span class="c13t-eti">{eti}</span>
        <p>{txt}</p>
      </div>
    {/each}
    <div class="c13t-bas">
      {#if e >= T}
        <p class="c13t-rep">{d.reponse}</p>
      {:else}
        <p class="c13t-q" class:c13t-vu={e >= T - 1}>Qu’est-ce qui cloche ?</p>
      {/if}
    </div>
  </div>
</div>

<style>
  .c13t { width: 100%; display: grid; grid-template-columns: 0.75fr 2fr; gap: 1.6em; align-items: start; margin-top: 0.3em; }
  .c13t-src { display: flex; flex-direction: column; gap: 0.3em; border-left: 6px solid var(--dk-encre); padding: 0.4em 0 0.4em 0.8em; }
  .c13t-src strong { font-size: 1.25em; line-height: 1.2; }
  .c13t-an { font-size: 2.1em; font-weight: 700; line-height: 1; }
  .c13t-qui { font-size: 0.75em; color: var(--dk-gris); }
  .c13t-eti { font-size: 0.62em; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; color: var(--dk-gris); }
  .c13t-corps { display: flex; flex-direction: column; gap: 0.55em; }
  .c13t-ligne { opacity: 0; transition: opacity 0.5s, border-color 0.5s, background 0.5s; border-left: 5px solid var(--dk-filet); padding: 0.15em 0 0.25em 0.7em; }
  .c13t-ligne.c13t-vu { opacity: 1; }
  .c13t-ligne p { margin: 0.1em 0 0; font-size: 0.98em; font-weight: 600; line-height: 1.35; }
  .c13t-ligne.c13t-faute { border-color: var(--dk-accent); background: var(--dk-fond-2); }
  .c13t-ligne.c13t-faute p, .c13t-ligne.c13t-faute .c13t-eti { color: var(--dk-accent); }
  .c13t-bas { min-height: 3.2em; margin-top: 0.3em; }
  .c13t-q { margin: 0; font-size: 1.6em; font-weight: 700; color: var(--dk-accent); opacity: 0; transition: opacity 0.5s; }
  .c13t-q.c13t-vu { opacity: 1; }
  .c13t-rep { margin: 0; font-size: 1.02em; font-weight: 700; line-height: 1.4; color: white; background: var(--dk-accent); padding: 0.6em 0.8em; }
</style>
