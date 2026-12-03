<script>
  /**
   * Les quatre études de la partie « biais », lues dans le texte comme Blais
   * et Gélineau à la séance 8 (M8Article) : la première page, puis la thèse,
   * la méthode et le résultat (l'argument d'ensemble, pas les détails), puis
   * « Quel est le problème dans la méthode ? », puis la réponse.
   *
   *   'gabarit-a' Medeiros (2021, RCSP, CC BY), le gabarit du travail final :
   *               introduction, question, littérature, hypothèse, données;
   *   'gabarit-b' le même article : ses résultats (figures 1 et 2);
   *   'gabarit-c' sa discussion, sa conclusion et ses limites;
   *   'lipset'    Lipset (1959, APSR) : la richesse favorise la démocratie;
   *   'ajry'      Acemoglu, Johnson, Robinson et Yared (2008, AER) : le
   *               biais par variable omise, souligné 49 ans plus tard;
   *   'pape'      Pape (2003, APSR) : les attentats suicides (sélection);
   *   'ars'       Ansolabehere, Rodden et Snyder (2008, APSR) : la
   *               réfutation de Converse (mesure);
   *   'geddes-a'  la thèse « réprimer les syndicats fait croître », telle que
   *               Geddes (1990) la présente (version de travail, UC Berkeley);
   *   'geddes-b'  son test : tous les pays en développement, r² = 0,07;
   *   'converse'  Converse (1964), réimprimé dans Critical Review (2006);
   *   'rr'        Reinhart et Rogoff (2010), version NBER (document de
   *               travail 15639), qui a donné la note de l'AER.
   *
   * Chaque passage est le texte exact du document (article.js le retrouve;
   * un passage absent fait échouer la page). Pages et mots :
   * outils/seance13_article.py.
   */
  import M8Article from './M8Article.svelte';
  import C13MiniGoa from './C13MiniGoa.svelte';
  import { PAGES as PP, MOTS as MP } from '$lib/data/seance13_pape.js';
  import { PAGES as PA, MOTS as MA } from '$lib/data/seance13_ars.js';
  import { PAGES as PJ, MOTS as MJ } from '$lib/data/seance13_ajry.js';
  import { PAGES as PL, MOTS as ML } from '$lib/data/seance13_lipset.js';
  import { PAGES as PMD, MOTS as MMD } from '$lib/data/seance13_medeiros.js';
  import { PAGES as PG, MOTS as MG } from '$lib/data/seance13_geddes.js';
  import { PAGES as PC, MOTS as MC } from '$lib/data/seance13_converse.js';
  import { PAGES as PR, MOTS as MR } from '$lib/data/seance13_rr.js';

  let { partie = 'pape' } = $props();

  // q : le temps « Quel est le problème dans la méthode ? »; r : le temps de la réponse.
  const D = {
    'gabarit-a': {
      pages: PMD, mots: MMD, numeros: ['p. 918', 'p. 919', 'p. 920', 'p. 921', 'p. 922', 'p. 923', 'p. 924', 'p. 925', 'p. 926', 'p. 927', 'p. 928', 'p. 929'], nom: 'Medeiros (2021)',
      src: (n) => `Medeiros (2021), Revue canadienne de science politique, 54(4), ${n} · accès libre (CC BY)`,
      etats: [
        { vue: 'page', passages: [{ phrase: 'Demand without Supply: Populist Attitudes', ton: 'encre' }] },
        { passages: [{ phrase: 'There has seemingly been a surge in populism throughout the world.' }] },
        { passages: [{ phrase: 'did Canadians hold populist attitudes and did these impact their vote choice when there was little or no fuel for populism?' }] },
        { passages: [{ phrase: 'A (Non-Thin) Populist Ideology', ton: 'encre' }, { phrase: 'The results of these studies show that populist attitudes lead to, unsurprisingly, a significant and positive impact on voting for populist parties.' }], focus: 1 },
        { passages: [{ phrase: 'While the lack of research into the impact of populist attitudes on vote choice in Canadian federal elections makes it difficult to propose formal hypotheses, it is nevertheless credible to expect that populist attitudes would have a positive relationship with voting for parties that have a history of populist rhetoric: specifically, the CPC and the NDP. Furthermore, since populist attitudes have also been found to negatively correlate with voting for non-populist parties (Akkerman et al., 2014)' }] },
        { passages: [{ phrase: 'survey data from the 2015 Canadian Election Study (CES) were utilized' }] },
        { passages: [{ phrase: 'The analyses adjust for standard demographic variables: gender, age, mother' }] },
        { passages: [{ phrase: 'The analyses adjust for standard demographic variables: gender, age, mother', ton: 'encre' }] }
      ],
      q: -1, r: -1
    },
    'gabarit-b': {
      pages: PMD, mots: MMD, numeros: ['p. 918', 'p. 919', 'p. 920', 'p. 921', 'p. 922', 'p. 923', 'p. 924', 'p. 925', 'p. 926', 'p. 927', 'p. 928', 'p. 929'], nom: 'Medeiros (2021)',
      src: (n) => `Medeiros (2021), Revue canadienne de science politique, 54(4), ${n} · accès libre (CC BY)`,
      etats: [
        { passages: [{ phrase: 'Figure 1. Distribution of Populist and Nativist Attitudes' }], focus: { page: 7, y: 25 } },
        { passages: [{ phrase: 'Specifically, it significantly, and strongly, hampered voting for the LPC.' }] },
        { passages: [{ phrase: 'Figure 2. Determinants of Vote Choice' }], focus: { page: 9, y: 25 } }
      ],
      q: -1, r: -1
    },
    'gabarit-c': {
      pages: PMD, mots: MMD, numeros: ['p. 918', 'p. 919', 'p. 920', 'p. 921', 'p. 922', 'p. 923', 'p. 924', 'p. 925', 'p. 926', 'p. 927', 'p. 928', 'p. 929'], nom: 'Medeiros (2021)',
      src: (n) => `Medeiros (2021), Revue canadienne de science politique, 54(4), ${n} · accès libre (CC BY)`,
      etats: [
        { passages: [{ phrase: 'for robustness purposes, a populist attitudes scale with the five items' }] },
        { passages: [{ phrase: 'The present article diverges from this conception of populism.' }] },
        { passages: [{ phrase: 'lead to two important findings.' }] },
        { passages: [{ phrase: 'While the scope of this research is limited to the context of the 2015 Canadian federal election' }] }
      ],
      q: -1, r: -1
    },
    lipset: {
      pages: PL, mots: ML, numeros: ['p. 69', 'p. 74', 'p. 75', 'p. 76'], nom: 'Lipset (1959)',
      src: (n) => `Lipset (1959), American Political Science Review, 53(1), ${n}`,
      etats: [
        { vue: 'site', passages: [] },
        { vue: 'page', passages: [{ phrase: 'SOME SOCIAL REQUISITES OF DEMOCRACY', ton: 'encre' }] },
        { passages: [{ phrase: 'the more well-to-do a nation, the greater the chances that it will sustain democracy.' }], calque: true },
        { passages: [{ phrase: 'averages (means) have been computed for the countries which have been classified as more or less democratic' }] },
        { passages: [{ phrase: 'A COMPARISON OF EUROPEAN, ENGLISH-SPEAKING AND LATIN AMERICAN' }] },
        { passages: [{ phrase: 'A COMPARISON OF EUROPEAN, ENGLISH-SPEAKING AND LATIN AMERICAN', ton: 'encre' }] },
        { passages: [{ phrase: 'A COMPARISON OF EUROPEAN, ENGLISH-SPEAKING AND LATIN AMERICAN', ton: 'encre' }] }
      ],
      q: 4, r: 5,
      goa: { x: 'Richesse d’un pays', y: 'Démocratie' },
      une: { img: 's13-lipset-site.png', l: 1143, h: 310, cadre: { x: 91.8, y: 24.5, l: 6.8, h: 19.4 }, src: 'Cambridge Core, la page de l’article, consultée le 3 décembre 2026',
        eti: 'Sur le site de la revue', grand: 'Cité 3 814 fois', gris: 'Un des articles les plus cités de l’American Political Science Review.' }
    },
    ajry: {
      pages: PJ, mots: MJ, numeros: ['p. 808', 'p. 809', 'p. 810', 'p. 811'], nom: 'Acemoglu et al. (2008)',
      src: (n) => `Acemoglu, Johnson, Robinson et Yared (2008), American Economic Review, 98(3), ${n}`,
      etats: [
        { vue: 'page', passages: [{ phrase: 'Income and Democracy', ton: 'encre' }] },
        { passages: [{ phrase: 'Existing studies establish a strong cross-country correlation between income and democracy but do not control for factors that simultaneously affect both variables.' }] },
        { passages: [{ phrase: 'We show that controlling for such factors by including country fixed effects removes the statistical association between income per capita and' }] },
        { passages: [{ phrase: 'reflects a positive correlation between changes in income and democracy over the past 500 years.' }] }
      ],
      q: -1, r: -1
    },
    pape: {
      pages: PP, mots: MP, numeros: ['p. 343', 'p. 344', 'p. 348'], nom: 'Pape (2003)',
      src: (n) => `Pape (2003), American Political Science Review, 97(3), ${n}`,
      etats: [
        { vue: 'site', passages: [] },
        { vue: 'page', passages: [{ phrase: 'The Strategic Logic of Suicide Terrorism', ton: 'encre' }] },
        { passages: [{ phrase: 'suicide terrorism follows a strategic logic, one specifically designed to coerce modern liberal democracies to make significant territorial concessions.' }], calque: true },
        { passages: [{ phrase: 'this study collects the universe of suicide terrorist attacks worldwide from 1980 to 2001, 188 in all.' }] },
        { passages: [{ phrase: 'every suicide terrorist campaign since 1980 has been targeted against a state that had a democratic form of government.' }] },
        { passages: [{ phrase: 'every suicide terrorist campaign since 1980 has been targeted against a state that had a democratic form of government.', ton: 'encre' }] },
        { passages: [{ phrase: 'every suicide terrorist campaign since 1980 has been targeted against a state that had a democratic form of government.', ton: 'encre' }] }
      ],
      q: 4, r: 5,
      goa: { x: 'Occupation par une démocratie', y: 'Campagne d’attentats-suicides' },
      une: { img: 's13-pape-site.png', l: 1381, h: 270, cadre: { x: 75.8, y: 27, l: 6, h: 25 }, src: 'Cambridge Core, la page de l’article, consultée le 3 décembre 2026',
        eti: 'Sur le site de la revue', grand: 'Cité 636 fois', gris: '' }
    },
    ars: {
      pages: PA, mots: MA, numeros: ['p. 215', 'p. 216', 'p. 222'], nom: 'Ansolabehere, Rodden et Snyder (2008)',
      src: (n) => `Ansolabehere, Rodden et Snyder (2008), American Political Science Review, 102(2), ${n}`,
      etats: [
        { vue: 'page', passages: [{ phrase: 'The Strength of Issues', ton: 'encre' }] },
        { passages: [{ phrase: 'manifestations of measurement error associated with individual survey items.' }] },
        { passages: [{ phrase: 'averaging a large number of survey items on the same broadly' }] },
        { passages: [{ phrase: 'This stability increases steadily as the number of survey items increases and can approach that of party' }] },
        { passages: [], focus: { page: 2, y: 20 } }
      ],
      q: -1, r: -1
    },
    'geddes-a': {
      pages: PG, mots: MG, numeros: ['titre', 'p. 4', 'p. 5', 'p. 10', 'fig. 2'], nom: 'Geddes (1990)',
      src: (n) => `Geddes (1990), version de travail, UC Berkeley, ${n} · publié dans Political Analysis, 2, 131-150`,
      etats: [
        { vue: 'page', passages: [] },
        { passages: [{ phrase: 'Analysts trying to explain why some developing countries have grown so much more rapidly than others frequently select a few successful new industrializing countries (NICs) for study, most often Taiwan, South Korea, Singapore, Brazil, and Mexico.' }] },
        { passages: [{ phrase: 'governments exerted extensive controls over labor and prevented most expressions of worker discontent.' }] },
        { passages: [{ phrase: 'federations of unions devoid of all but token political power are real comparative advantages in international economic' }] },
        { passages: [{ phrase: 'so analysts conclude that labor repression causes' }] },
        { passages: [{ phrase: 'so analysts conclude that labor repression causes', ton: 'encre' }] },
        { passages: [{ phrase: 'Perhaps there are other countries which suppress labor to the same or greater degree and which have failed to prosper economically.' }] }
      ],
      q: 5, r: 6
    },
    'geddes-b': {
      pages: PG, mots: MG, numeros: ['titre', 'p. 4', 'p. 5', 'p. 10', 'fig. 2'], nom: 'Geddes (1990)',
      src: (n) => `Geddes (1990), version de travail, UC Berkeley, ${n} · publié dans Political Analysis, 2, 131-150`,
      etats: [
        { passages: [{ phrase: 'it is necessary to select a representative sample of cases' }] },
        { passages: [{ phrase: 'If the universe is too large to make examining every case feasible, cases should be selected from it at random.' }] },
        { passages: [{ phrase: 'I have included Taiwan and all developing countries for which the World Bank collects data' }] },
        { passages: [{ phrase: 'the apparent relationship between labor repression and growth disappears.' }, { phrase: 'The slope coefficient is slightly negative, and the r-squared is .07.' }] },
        { passages: [], focus: { page: 4, y: 35 } }
      ],
      q: -1, r: -1
    },
    converse: {
      pages: PC, mots: MC, numeros: ['p. 1', 'p. 2', 'p. 44', 'p. 45', 'p. 49', 'p. 51'], nom: 'Converse (1964)',
      src: (n) => `Converse (1964), réimprimé dans Critical Review, 18(1-3), 2006, ${n}`,
      etats: [
        { vue: 'site', passages: [] },
        { vue: 'page', passages: [{ phrase: 'THE NATURE OF BELIEF SYSTEMS', ton: 'encre' }] },
        { passages: [{ phrase: 'Our focus in this article is differences in the nature of belief systems held on the one hand by political actors and, on the other, by the masses' }], calque: true },
        { passages: [{ phrase: 'A longitudinal study of the American electorate over a four-year period has permitted us to ask the same questions of the same people a number of times, usually separated by close to two-year intervals.' }], calque: 'item' },
        { passages: [{ phrase: 'only about thirteen people out of twenty manage to locate themselves even on the same side of the controversy in successive interrogations, when ten out of twenty could have done so by chance alone.' }] },
        { passages: [{ phrase: 'large portions of an electorate do not have meaningful beliefs' }] },
        { passages: [{ phrase: 'large portions of an electorate do not have meaningful beliefs', ton: 'encre' }] },
        { passages: [{ phrase: 'item reliability is adequate' }] }
      ],
      q: 5, r: 6,
      // Une des questions du panel, telle que Converse la donne (note 21, p. 69).
      item: { fr: 'Le gouvernement à Washington devrait voir à ce que toute personne qui veut travailler puisse trouver un emploi.', en: 'The government in Washington ought to see to it that everybody who wants to work can find a job.', src: 'Converse (1964), note 21, p. 69' },
      goa: { x: 'Élite ou électeur ordinaire', y: 'Opinions stables et cohérentes' },
      une: { img: 's13-converse-site.png', l: 1575, h: 410, cadre: { x: 0, y: 53, l: 7.8, h: 20.5 }, src: 'Taylor & Francis, la page de la réimpression de 2006, consultée le 3 décembre 2026',
        eti: 'Sur le site de la revue', grand: 'Cité 665 fois', gris: 'Seulement la réimpression de 2006. Le texte de 1964 est cité bien plus souvent.' }
    },
    rr: {
      pages: PR, mots: MR, numeros: ['p. 1', 'p. 2', 'p. 7', 'p. 8'], nom: 'Reinhart et Rogoff (2010)',
      src: (n) => `Reinhart et Rogoff (2010), NBER Working Paper 15639, ${n} · la note publiée dans l’American Economic Review, 100(2), 573-578`,
      etats: [
        { vue: 'site', passages: [] },
        { vue: 'page', passages: [{ phrase: 'Growth in a Time of Debt', ton: 'encre' }] },
        { passages: [{ phrase: 'We study economic growth and inflation at different levels of government and external debt.' }], calque: true },
        { passages: [{ phrase: 'Our analysis is based on new data on forty-four countries spanning about two hundred years.' }] },
        { passages: [{ phrase: 'over 90 percent of GDP are roughly one percent lower than otherwise' }] },
        { passages: [], focus: { page: 3, y: 30 } },
        { passages: [], focus: { page: 3, y: 30 } }
      ],
      q: 4, r: 5,
      goa: { x: 'Dette publique', y: 'Croissance économique' },
      une: { img: 's13-rr-site.png', l: 1143, h: 286, cadre: { x: 29.8, y: 86.5, l: 9.5, h: 12 }, src: 'Google Scholar, consulté le 3 décembre 2026',
        eti: 'Sur Google Scholar', grand: 'Cité 6 626 fois', gris: '' }
    }
  };
  const d = D[partie];
</script>

{#snippet source(n)}{d.src(n)}{/snippet}
{#snippet calque(e0)}
  {#if d.etats[e0]?.calque === 'item'}
    <div class="c13l-item">
      <span class="c13l-eti">Une des questions posées en 1956, 1958 et 1960</span>
      <p class="c13l-item-q">« {d.item.fr} »</p>
      <p class="c13l-gris" lang="en">« {d.item.en} »</p>
      <p class="c13l-gris">{d.item.src}</p>
    </div>
  {:else if d.goa}
    <div class="c13l-goa"><C13MiniGoa x={d.goa.x} y={d.goa.y} /></div>
  {/if}
{/snippet}

<M8Article etats={d.etats} pages={d.pages} mots={d.mots} numeros={d.numeros} premiere={1} nom={d.nom} {source} rail={d.rail ?? true} une={d.une ?? null} calque={d.goa || d.item ? calque : null}>
  {#snippet note(e0)}
    <!-- Le temps 0 des études qui ont une capture du site (d.une) : la carte
         des citations. Les autres temps gardent leur numéro sans elle (e). -->
    {@const e = d.une ? e0 - 1 : e0}
    {#if d.une && e0 === 0}
      <span class="c13l-eti">{d.une.eti}</span>
      <p class="c13l-grand">{d.une.grand}</p>
      {#if d.une.gris}<p class="c13l-gris">{d.une.gris}</p>{/if}
    {:else if e === d.q}
      <span class="c13l-eti">À vous</span>
      <p class="c13l-q">Quel est le problème dans la méthode ?</p>
    {:else if e === d.r}
      {#if partie === 'lipset'}
        <span class="c13l-eti c13l-r">Le biais, souligné par Acemoglu, Johnson, Robinson et Yared (2008)</span>
        <p class="c13l-grand c13l-r">Une variable omise</p>
        <p class="c13l-gris">Il compare des pays entre eux sans tenir compte de leur histoire, qui agit à la fois sur leur richesse et sur leur régime politique.</p>
      {:else if partie === 'pape'}
        <span class="c13l-eti c13l-r">Le biais, souligné par Ashworth, Clinton, Meirowitz et Ramsay (2008)</span>
        <p class="c13l-grand c13l-r">Un biais de sélection : seulement des cas où le résultat s’est produit</p>
        <p class="c13l-gris">Dans la même revue, ils expliquent que pour savoir si l’occupation cause les attentats, il faut aussi étudier les occupations sans attentats. Pape a répondu qu’il étudiait tous les cas d’attentats.</p>
      {:else if partie === 'geddes-a'}
        <span class="c13l-eti c13l-r">Le biais, souligné par Geddes (1990)</span>
        <p class="c13l-grand c13l-r">Un biais de sélection : des cas choisis selon le résultat</p>
        <p class="c13l-gris">Seulement des pays qui ont réussi. Et les pays qui répriment autant leurs syndicats, mais qui n’ont pas réussi ?</p>
      {:else if partie === 'converse'}
        <span class="c13l-eti c13l-r">Le biais, souligné par Ansolabehere, Rodden et Snyder (2008)</span>
        <p class="c13l-grand c13l-r">Un biais de mesure : une seule question par enjeu</p>
        <p class="c13l-gris">Converse mesurait chaque opinion avec une seule question. Quand on combine plusieurs questions sur le même enjeu, les opinions sont stables.</p>
      {:else}
        <span class="c13l-eti c13l-r">Le biais, souligné par Panizza et Presbitero (2014) et d’autres</span>
        <p class="c13l-grand c13l-r">Un biais de simultanéité</p>
        <p class="c13l-gris">La dette est mesurée en pourcentage du PIB. Quand l’économie ralentit, ce pourcentage monte même si l’État n’emprunte pas davantage. La croissance agit donc aussi sur la dette. Une fois ce problème traité, ils ne trouvent pas d’effet de la dette sur la croissance.</p>
      {/if}
    {:else if partie === 'gabarit-a'}
      {#if e === 0}
        <span class="c13l-eti">Un vrai article, section par section</span>
        <p class="c13l-ref" lang="en">Medeiros, M. (2021). Demand without supply: Populist attitudes without salient supply-side factors of populism. <em>Revue canadienne de science politique</em>, <em>54</em>(4), 918–938.</p>
        <p class="c13l-gris">Avec le CES 2015. On suit son plan, puis on fait notre version avec le CES 2025.</p>
      {:else if e === 1}
        <span class="c13l-eti">1 · Introduction</span>
        <p class="c13l-grand">Le contexte, et pourquoi la question compte</p>
        <p class="c13l-gris">Lui : la vague populiste mondiale, et un Canada qu’on dit à l’abri. Nous : l’élection de 2025, Carney contre Poilievre.</p>
      {:else if e === 2}
        <span class="c13l-eti">2 · La question de recherche</span>
        <p class="c13l-grand">Une phrase, un X, un Y</p>
        <p class="c13l-gris">Nous : les gens qui pensent que les politiciens ne se soucient pas des gens aiment-ils davantage le Parti conservateur ?</p>
      {:else if e === 3}
        <span class="c13l-eti">3 · La revue de littérature</span>
        <p class="c13l-grand">Ce qu’on sait déjà, et ce qu’on ne sait pas</p>
        <p class="c13l-gris">Lui : les études européennes sur le vote populiste, et ce qui manque : le populisme là où aucun parti ne l’alimente. Vous : au moins 8 sources scientifiques.</p>
      {:else if e === 4}
        <span class="c13l-eti">4 · L’hypothèse</span>
        <p class="c13l-grand">Tirée de la littérature, avec son hypothèse nulle</p>
      {:else if e === 5}
        <span class="c13l-eti">5 · Données et méthodes</span>
        <p class="c13l-grand">La source, Y, X, la méthode</p>
        <p class="c13l-gris">Lui : le CES 2015, le vote, une échelle de 3 questions. Nous : le CES 2025, le sentiment envers le Parti conservateur (0 à 100), une seule question, deux régressions linéaires.</p>
      {:else if e === 6}
        <span class="c13l-eti">5 · Les contrôles</span>
        <p class="c13l-grand">Ce qui pourrait agir à la fois sur X et sur Y : le GOA</p>
      {:else}
        <span class="c13l-eti">Et maintenant</span>
        <p class="c13l-grand c13l-r">Notre GOA, puis on code</p>
      {/if}
    {:else if partie === 'gabarit-b'}
      {#if e === 0}
        <span class="c13l-eti">6 · Résultats : d’abord décrire</span>
        <p class="c13l-grand">Sa figure 1 : la distribution des attitudes populistes</p>
        <p class="c13l-gris">Nous : l’histogramme de Y et le diagramme de X.</p>
      {:else if e === 1}
        <span class="c13l-eti">6 · Résultats : le résultat principal, en mots</span>
        <p class="c13l-grand">Le populisme nuisait nettement au vote libéral</p>
      {:else}
        <span class="c13l-eti">6 · Résultats : la régression</span>
        <p class="c13l-grand">Sa figure 2. Nous : un tableau de régression</p>
      {/if}
    {:else if partie === 'gabarit-c'}
      {#if e === 0}
        <span class="c13l-eti">7 · Discussion</span>
        <p class="c13l-grand">Le résultat tient-il si on fait autrement ?</p>
      {:else if e === 1}
        <span class="c13l-eti">9 · Conclusion</span>
        <p class="c13l-grand">Rappeler la question, l’argument et la réponse</p>
      {:else if e === 2}
        <span class="c13l-eti">9 · Conclusion</span>
        <p class="c13l-grand">Les résultats, en quelques lignes</p>
      {:else}
        <span class="c13l-eti">8 · Limites : chez lui, dans la conclusion</span>
        <p class="c13l-grand">Ce que l’étude ne permet pas de dire, et comment faire mieux</p>
      {/if}
    {:else if partie === 'lipset'}
      {#if e === 0}
        <span class="c13l-eti c13l-r">Étude 1 de 4 · trouvez le biais</span>
        <p class="c13l-ref" lang="en">Lipset, S. M. (1959). Some social requisites of democracy: Economic development and political legitimacy. <em>American Political Science Review</em>, <em>53</em>(1), 69–105.</p>
      {:else if e === 1}
        <span class="c13l-eti">La thèse</span>
        <p class="c13l-grand">Plus un pays est riche, plus il a de chances de rester démocratique</p>
      {:else if e === 2}
        <span class="c13l-eti c13l-r">La méthode</span>
        <p class="c13l-grand">Comparer des pays entre eux, à une même époque</p>
        <p class="c13l-gris">La richesse moyenne des pays plus démocratiques et celle des pays moins démocratiques, en Europe, dans le monde anglophone et en Amérique latine.</p>
      {:else}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand">Les pays plus démocratiques sont plus riches, plus industrialisés, plus instruits</p>
        <p class="c13l-gris">Sa conclusion : le développement économique favorise la démocratie.</p>
      {/if}
    {:else if partie === 'ajry'}
      {#if e === 0}
        <span class="c13l-eti">49 ans plus tard</span>
        <p class="c13l-ref" lang="en">Acemoglu, D., Johnson, S., Robinson, J. A., &amp; Yared, P. (2008). Income and democracy. <em>American Economic Review</em>, <em>98</em>(3), 808–842.</p>
        <p class="c13l-gris">Le résumé de l’article.</p>
      {:else if e === 1}
        <span class="c13l-eti">Leur critique</span>
        <p class="c13l-grand">Les études ne contrôlent pas les facteurs qui agissent à la fois sur la richesse et sur la démocratie</p>
        <p class="c13l-gris">Un facteur qui agit à la fois sur X et sur Y est une variable omise.</p>
      {:else if e === 2}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand c13l-r">Une fois ces facteurs contrôlés, le lien entre richesse et démocratie disparaît</p>
      {:else}
        <span class="c13l-eti">La variable omise</span>
        <p class="c13l-grand">L’histoire de chaque pays</p>
        <p class="c13l-gris">Richesse et démocratie ont évolué ensemble sur 500 ans.</p>
      {/if}
    {:else if partie === 'pape'}
      {#if e === 0}
        <span class="c13l-eti c13l-r">Étude 2 de 4 · trouvez le biais</span>
        <p class="c13l-ref" lang="en">Pape, R. A. (2003). The strategic logic of suicide terrorism. <em>American Political Science Review</em>, <em>97</em>(3), 343–361.</p>
      {:else if e === 1}
        <span class="c13l-eti">La thèse</span>
        <p class="c13l-grand">Les attentats suicides servent à faire céder des démocraties</p>
        <p class="c13l-gris">Pour qu’elles retirent leurs troupes d’un territoire.</p>
      {:else if e === 2}
        <span class="c13l-eti c13l-r">La méthode</span>
        <p class="c13l-grand">Réunir tous les attentats suicides du monde, de 1980 à 2001</p>
        <p class="c13l-gris">188 attentats. Puis chercher ce qu’ils ont en commun.</p>
      {:else}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand">Toutes les campagnes visent un État démocratique</p>
        <p class="c13l-gris">Sa conclusion : l’occupation d’un territoire par une démocratie provoque les attentats suicides.</p>
      {/if}
    {:else if partie === 'ars'}
      {#if e === 0}
        <span class="c13l-eti">La réfutation</span>
        <p class="c13l-ref" lang="en">Ansolabehere, S., Rodden, J., &amp; Snyder, J. M. (2008). The strength of issues: Using multiple measures to gauge preference stability, ideological constraint, and issue voting. <em>American Political Science Review</em>, <em>102</em>(2), 215–232.</p>
      {:else if e === 1}
        <span class="c13l-eti">Leur thèse</span>
        <p class="c13l-grand c13l-r">L’instabilité vient de l’erreur de mesure de chaque question</p>
        <p class="c13l-gris">Pas des électeurs.</p>
      {:else if e === 2}
        <span class="c13l-eti">Leur méthode</span>
        <p class="c13l-grand">La moyenne de plusieurs questions sur un même thème</p>
        <p class="c13l-gris">Une échelle, comme à la séance 9.</p>
      {:else if e === 3}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand">Plus il y a de questions, plus les opinions sont stables</p>
        <p class="c13l-gris">Presque autant que l’identification partisane.</p>
      {:else}
        <span class="c13l-eti">Leur figure 1</span>
        <p class="c13l-grand">La stabilité monte avec le nombre de questions</p>
        <p class="c13l-gris">Corrélation entre 1990 et 1992, selon le nombre de questions dans l’échelle.</p>
      {/if}
    {:else if partie === 'geddes-a'}
      {#if e === 0}
        <span class="c13l-eti">L’article</span>
        <p class="c13l-ref" lang="en">Geddes, B. (1990). How the cases you choose affect the answers you get: Selection bias in comparative politics. <em>Political Analysis</em>, <em>2</em>, 131–150.</p>
        <p class="c13l-gris">Elle décrit d’abord ce que font d’autres chercheurs.</p>
      {:else if e === 1}
        <span class="c13l-eti">La question et les cas</span>
        <p class="c13l-grand">Pourquoi certains pays croissent-ils si vite ? On étudie les pays qui ont réussi.</p>
        <p class="c13l-gris">Taïwan, la Corée du Sud, Singapour, le Brésil, le Mexique.</p>
      {:else if e === 2}
        <span class="c13l-eti">Ce qu’ils observent</span>
        <p class="c13l-grand">Tous contrôlent les syndicats et étouffent les protestations</p>
      {:else if e === 3}
        <span class="c13l-eti">Chalmers Johnson (1987)</span>
        <p class="c13l-grand">Des syndicats sans pouvoir : « un véritable avantage comparatif »</p>
      {:else}
        <span class="c13l-eti">La conclusion</span>
        <p class="c13l-grand">Réprimer les syndicats cause la croissance</p>
      {/if}
    {:else if partie === 'geddes-b'}
      {#if e === 0}
        <span class="c13l-eti">Ce qu’il faudrait faire</span>
        <p class="c13l-grand">Un échantillon représentatif de tous les cas</p>
      {:else if e === 1}
        <span class="c13l-eti">Trop de cas ?</span>
        <p class="c13l-grand">Les tirer au hasard</p>
      {:else if e === 2}
        <span class="c13l-eti">Ce que fait Geddes</span>
        <p class="c13l-grand">Presque tous les pays en développement</p>
        <p class="c13l-gris">Les données de la Banque mondiale, 1960 à 1982.</p>
      {:else if e === 3}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand c13l-r">La relation disparaît : r² = 0,07</p>
      {:else}
        <span class="c13l-eti">Sa figure 2</span>
        <p class="c13l-grand">Tous les pays : la droite descend un peu</p>
      {/if}
    {:else if partie === 'converse'}
      {#if e === 0}
        <span class="c13l-eti c13l-r">Étude 3 de 4 · trouvez le biais</span>
        <p class="c13l-ref" lang="en">Converse, P. E. (1964). The nature of belief systems in mass publics. In D. E. Apter (Ed.), <em>Ideology and discontent</em>. Free Press.</p>
        <p class="c13l-gris">Un des textes les plus cités de la science politique.</p>
      {:else if e === 1}
        <span class="c13l-eti">La question</span>
        <p class="c13l-grand">Les électeurs ordinaires ont-ils des opinions politiques aussi stables et cohérentes que les élites ?</p>
      {:else if e === 2}
        <span class="c13l-eti c13l-r">La méthode</span>
        <p class="c13l-grand">Poser les mêmes questions aux mêmes personnes, à deux ans d’intervalle</p>
        <p class="c13l-gris">1956, 1958, 1960. Une seule question par enjeu.</p>
      {:else if e === 3}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand">13 personnes sur 20 restent du même côté. Le hasard en donnerait 10.</p>
      {:else}
        <span class="c13l-eti">La conclusion</span>
        <p class="c13l-grand">Une grande partie de l’électorat n’a pas de vraies opinions</p>
      {/if}
    {:else}
      {#if e === 0}
        <span class="c13l-eti c13l-r">Étude 4 de 4 · trouvez le biais</span>
        <p class="c13l-ref" lang="en">Reinhart, C. M., &amp; Rogoff, K. S. (2010). Growth in a time of debt. <em>American Economic Review</em>, <em>100</em>(2), 573–578.</p>
        <p class="c13l-gris">Ici, la version de travail du NBER.</p>
      {:else if e === 1}
        <span class="c13l-eti">La question</span>
        <p class="c13l-grand">La dette publique ralentit-elle la croissance ?</p>
      {:else if e === 2}
        <span class="c13l-eti c13l-r">La méthode</span>
        <p class="c13l-grand">Classer chaque année selon la dette du pays, puis comparer la croissance</p>
        <p class="c13l-gris">44 pays, environ deux siècles. Quatre catégories : moins de 30 %, 30 à 60 %, 60 à 90 %, plus de 90 % du PIB.</p>
      {:else}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand">Oui, une dette publique élevée ralentit la croissance</p>
        <p class="c13l-gris">Au-delà de 90 % du PIB, la croissance médiane est plus faible d’environ un point. Le résultat a été cité dans les débats sur l’austérité.</p>
      {/if}
    {/if}
  {/snippet}
</M8Article>

<style>
  .c13l-eti { font-size: 0.62em; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; color: var(--dk-gris); }
  .c13l-ref { margin: 0; font-size: 0.85em; line-height: 1.45; }
  .c13l-grand { margin: 0; font-size: 1.3em; font-weight: 700; line-height: 1.3; }
  .c13l-gris { margin: 0; font-size: 0.9em; color: var(--dk-gris); line-height: 1.4; }
  .c13l-q { margin: 0; font-size: 1.8em; font-weight: 700; line-height: 1.2; color: var(--dk-accent); }
  .c13l-r { color: var(--dk-accent); }
  .c13l-goa { width: 82%; }
  .c13l-item { width: 82%; display: flex; flex-direction: column; gap: 0.5em; border-left: 8px solid var(--dk-accent); padding-left: 1em; }
  .c13l-item-q { margin: 0; font-size: 1.35em; font-weight: 700; line-height: 1.3; }
</style>
