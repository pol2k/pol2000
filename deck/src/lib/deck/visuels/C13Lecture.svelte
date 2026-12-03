<script>
  /**
   * Les quatre études de la partie « biais », lues dans le texte comme Blais
   * et Gélineau à la séance 8 (M8Article) : la première page, puis la
   * question, les données, le résultat et la conclusion surlignés là où ils
   * sont imprimés, puis « Qu'est-ce qui cloche ? », puis la réponse.
   *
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
  import { PAGES as PP, MOTS as MP } from '$lib/data/seance13_pape.js';
  import { PAGES as PA, MOTS as MA } from '$lib/data/seance13_ars.js';
  import { PAGES as PJ, MOTS as MJ } from '$lib/data/seance13_ajry.js';
  import { PAGES as PL, MOTS as ML } from '$lib/data/seance13_lipset.js';
  import { PAGES as PG, MOTS as MG } from '$lib/data/seance13_geddes.js';
  import { PAGES as PC, MOTS as MC } from '$lib/data/seance13_converse.js';
  import { PAGES as PR, MOTS as MR } from '$lib/data/seance13_rr.js';

  let { partie = 'pape' } = $props();

  // q : le temps « Qu'est-ce qui cloche ? »; r : le temps de la réponse.
  const D = {
    lipset: {
      pages: PL, mots: ML, numeros: ['p. 69', 'p. 74', 'p. 75', 'p. 76'], nom: 'Lipset (1959)',
      src: (n) => `Lipset (1959), American Political Science Review, 53(1), ${n}`,
      etats: [
        { vue: 'page', passages: [{ phrase: 'SOME SOCIAL REQUISITES OF DEMOCRACY', ton: 'encre' }] },
        { passages: [{ phrase: 'TABLE I. CLASSIFICATION OF EUROPEAN, ENGLISH-SPEAKING AND LATIN AMERICAN' }] },
        { passages: [{ phrase: 'the more well-to-do a nation, the greater the chances that it will sustain democracy.' }] },
        { passages: [{ phrase: 'averages (means) have been computed for the countries which have been classified as more or less democratic' }] },
        { passages: [{ phrase: 'In the more democratic European countries, there are 17 persons per motor vehicle compared to 143 for the less' }] },
        { passages: [{ phrase: 'A COMPARISON OF EUROPEAN, ENGLISH-SPEAKING AND LATIN AMERICAN' }] },
        { passages: [{ phrase: 'A COMPARISON OF EUROPEAN, ENGLISH-SPEAKING AND LATIN AMERICAN', ton: 'encre' }] },
        { passages: [{ phrase: 'A COMPARISON OF EUROPEAN, ENGLISH-SPEAKING AND LATIN AMERICAN', ton: 'encre' }] }
      ],
      q: 6, r: 7
    },
    ajry: {
      pages: PJ, mots: MJ, numeros: ['p. 808', 'p. 809', 'p. 810', 'p. 811'], nom: 'Acemoglu et al. (2008)',
      src: (n) => `Acemoglu, Johnson, Robinson et Yared (2008), American Economic Review, 98(3), ${n}`,
      etats: [
        { vue: 'page', passages: [{ phrase: 'Income and Democracy', ton: 'encre' }] },
        { passages: [{ phrase: 'Existing studies establish a strong cross-country correlation between income and democracy but do not control for factors that simultaneously affect both variables.' }] },
        { passages: [], focus: { page: 1, y: 22 } },
        { passages: [{ phrase: 'Second, and more important, there is the potential for omitted variable bias.' }, { phrase: 'Some other factor may determine both the nature of the political regime and the potential for economic growth.', ton: 'encre' }] },
        { passages: [{ phrase: 'historical factors influencing both political and economic development.' }] },
        { passages: [{ phrase: 'to ask whether Colombia is more likely to become (relatively) democratic as it becomes (relatively) richer.' }] },
        { passages: [{ phrase: 'once fixed effects are introduced, the positive relationship between income per capita and various measures of democracy disappears.' }] },
        { passages: [], focus: { page: 3, y: 24 } }
      ],
      q: -1, r: -1
    },
    pape: {
      pages: PP, mots: MP, numeros: ['p. 343', 'p. 344', 'p. 348'], nom: 'Pape (2003)',
      src: (n) => `Pape (2003), American Political Science Review, 97(3), ${n}`,
      etats: [
        { vue: 'page', passages: [{ phrase: 'The Strategic Logic of Suicide Terrorism', ton: 'encre' }] },
        { passages: [{ phrase: 'this study collects the universe of suicide terrorist attacks worldwide from 1980 to 2001, 188 in all.' }] },
        { passages: [{ phrase: 'suicide terrorism follows a strategic logic, one specifically designed to coerce modern liberal democracies to make significant territorial concessions.' }] },
        { passages: [{ phrase: 'the withdrawal of the target state’s military forces from what the terrorists see as national homeland.' }] },
        { passages: [{ phrase: 'every suicide terrorist campaign since 1980 has been targeted against a state that had a democratic form of government.' }] },
        { passages: [{ phrase: 'TABLE 1.' }] },
        { passages: [{ phrase: 'TABLE 1.', ton: 'encre' }] },
        { passages: [{ phrase: 'TABLE 1.' }] }
      ],
      q: 6, r: 7
    },
    ars: {
      pages: PA, mots: MA, numeros: ['p. 215', 'p. 216', 'p. 222'], nom: 'Ansolabehere, Rodden et Snyder (2008)',
      src: (n) => `Ansolabehere, Rodden et Snyder (2008), American Political Science Review, 102(2), ${n}`,
      etats: [
        { vue: 'page', passages: [{ phrase: 'The Strength of Issues', ton: 'encre' }] },
        { passages: [{ phrase: 'the vast majority of voters have incoherent and unstable preferences about political issues' }] },
        { passages: [{ phrase: 'manifestations of measurement error associated with individual survey items.' }] },
        { passages: [{ phrase: 'averaging a large number of survey items on the same broadly' }] },
        { passages: [{ phrase: 'This stability increases steadily as the number of survey items increases and can approach that of party' }] },
        { passages: [{ phrase: 'issue preferences have much greater explanatory power in models of presidential vote choice' }] },
        { passages: [{ phrase: 'The correlations observed by Converse are easily reconciled with a model in which there is a high degree of measurement error and a high degree of stability in preferences' }] },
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
      pages: PC, mots: MC, numeros: ['p. 1', 'p. 44', 'p. 45', 'p. 49', 'p. 51'], nom: 'Converse (1964)',
      src: (n) => `Converse (1964), réimprimé dans Critical Review, 18(1-3), 2006, ${n}`,
      etats: [
        { vue: 'page', passages: [{ phrase: 'THE NATURE OF BELIEF SYSTEMS', ton: 'encre' }] },
        { passages: [{ phrase: 'A longitudinal study of the American electorate over a four-year period has permitted us to ask the same questions of the same people a number of times, usually separated by close to two-year intervals.' }] },
        { passages: [{ phrase: 'only about thirteen people out of twenty manage to locate themselves even on the same side of the controversy in successive interrogations, when ten out of twenty could have done so by chance alone.' }] },
        { passages: [{ phrase: 'some people who are responding to the items as though flipping a coin' }] },
        { passages: [{ phrase: 'large portions of an electorate do not have meaningful beliefs' }] },
        { passages: [{ phrase: 'large portions of an electorate do not have meaningful beliefs', ton: 'encre' }] },
        { passages: [{ phrase: 'item reliability is adequate' }] }
      ],
      q: 5, r: 6
    },
    rr: {
      pages: PR, mots: MR, numeros: ['p. 1', 'p. 2', 'p. 7', 'p. 8'], nom: 'Reinhart et Rogoff (2010)',
      src: (n) => `Reinhart et Rogoff (2010), NBER Working Paper 15639, ${n} · la note publiée dans l’American Economic Review, 100(2), 573-578`,
      etats: [
        { vue: 'page', passages: [{ phrase: 'Growth in a Time of Debt', ton: 'encre' }] },
        { passages: [{ phrase: 'We study economic growth and inflation at different levels of government and external debt.' }] },
        { passages: [{ phrase: 'Our analysis is based on new data on forty-four countries spanning about two hundred years.' }] },
        { passages: [{ phrase: 'over 90 percent of GDP are roughly one percent lower than otherwise' }] },
        { passages: [{ phrase: 'The annual observations are grouped into four categories, according to the ratio' }] },
        { passages: [], focus: { page: 3, y: 30 } },
        { passages: [], focus: { page: 3, y: 30 } },
        { passages: [], focus: { page: 3, y: 30 } }
      ],
      q: 6, r: 7
    }
  };
  const d = D[partie];
</script>

{#snippet source(n)}{d.src(n)}{/snippet}

<M8Article etats={d.etats} pages={d.pages} mots={d.mots} numeros={d.numeros} premiere={1} nom={d.nom} {source} rail={d.rail ?? true}>
  {#snippet note(e)}
    {#if e === d.q}
      <span class="c13l-eti">À vous</span>
      <p class="c13l-q">Qu’est-ce qui cloche ?</p>
    {:else if e === d.r}
      {#if partie === 'lipset'}
        <span class="c13l-eti c13l-r">Le biais, souligné par Acemoglu, Johnson, Robinson et Yared (2008)</span>
        <p class="c13l-grand c13l-r">Une variable omise</p>
        <p class="c13l-gris">Il compare des pays entre eux, sans tenir compte de ce qui agit à la fois sur leur richesse et sur leur régime politique : leur histoire.</p>
      {:else if partie === 'pape'}
        <span class="c13l-eti c13l-r">Le biais, souligné par Ashworth, Clinton, Meirowitz et Ramsay (2008)</span>
        <p class="c13l-grand c13l-r">Un biais de sélection : seulement des cas où le résultat s’est produit</p>
        <p class="c13l-gris">Leur commentaire, dans la même revue : pour savoir si l’occupation cause les attentats suicides, il faut aussi les occupations sans attentats. Pape leur a répondu qu’il étudiait tous les cas d’attentats.</p>
      {:else if partie === 'geddes-a'}
        <span class="c13l-eti c13l-r">Le biais, souligné par Geddes (1990)</span>
        <p class="c13l-grand c13l-r">Un biais de sélection : des cas choisis selon le résultat</p>
        <p class="c13l-gris">Seulement des pays qui ont réussi. Et les pays qui répriment autant leurs syndicats, mais qui n’ont pas réussi ?</p>
      {:else if partie === 'converse'}
        <span class="c13l-eti c13l-r">Le biais, souligné par Ansolabehere, Rodden et Snyder (2008)</span>
        <p class="c13l-grand c13l-r">Un biais de mesure : une seule question par enjeu</p>
        <p class="c13l-gris">Converse jugeait ses questions fiables. Leur article, 44 ans plus tard : avec plusieurs questions par enjeu, les opinions sont stables.</p>
      {:else}
        <span class="c13l-eti c13l-r">Le biais, souligné par Panizza et Presbitero (2014) et d’autres</span>
        <p class="c13l-grand c13l-r">Un biais de simultanéité</p>
        <p class="c13l-gris">La dette est mesurée en pourcentage du PIB : si l’économie ralentit, ce pourcentage monte, même sans emprunter davantage. La croissance agit donc sur la dette. Une fois ce problème traité, ils ne trouvent pas d’effet causal de la dette sur la croissance (Journal of Macroeconomics).</p>
      {/if}
    {:else if partie === 'lipset'}
      {#if e === 0}
        <span class="c13l-eti">L’article</span>
        <p class="c13l-ref" lang="en">Lipset, S. M. (1959). Some social requisites of democracy: Economic development and political legitimacy. <em>American Political Science Review</em>, <em>53</em>(1), 69–105.</p>
        <p class="c13l-gris">Un des articles les plus cités de l’histoire de la revue.</p>
      {:else if e === 1}
        <span class="c13l-eti">Son tableau 1 : les cas</span>
        <p class="c13l-grand">Des pays d’Europe, du monde anglophone et d’Amérique latine</p>
        <p class="c13l-gris">Classés en démocraties stables, démocraties instables et dictatures.</p>
      {:else if e === 2}
        <span class="c13l-eti">La thèse</span>
        <p class="c13l-grand">Plus un pays est riche, plus il a de chances de rester démocratique</p>
      {:else if e === 3}
        <span class="c13l-eti">La méthode</span>
        <p class="c13l-grand">Comparer la richesse moyenne des pays plus démocratiques et des pays moins démocratiques</p>
      {:else if e === 4}
        <span class="c13l-eti">Le résultat, par exemple</span>
        <p class="c13l-grand">17 personnes par voiture dans les démocraties européennes, 143 dans les autres</p>
      {:else}
        <span class="c13l-eti">Son tableau 2</span>
        <p class="c13l-grand">La richesse, l’industrialisation, l’éducation : toujours plus élevées dans les pays plus démocratiques</p>
        <p class="c13l-gris">Conclusion : le développement économique favorise la démocratie.</p>
      {/if}
    {:else if partie === 'ajry'}
      {#if e === 0}
        <span class="c13l-eti">49 ans plus tard</span>
        <p class="c13l-ref" lang="en">Acemoglu, D., Johnson, S., Robinson, J. A., &amp; Yared, P. (2008). Income and democracy. <em>American Economic Review</em>, <em>98</em>(3), 808–842.</p>
      {:else if e === 1}
        <span class="c13l-eti">Leur critique</span>
        <p class="c13l-grand">Les études comparent les pays sans contrôler ce qui agit à la fois sur la richesse et sur la démocratie</p>
      {:else if e === 2}
        <span class="c13l-eti">Leur figure 1</span>
        <p class="c13l-grand">La corrélation de Lipset est bien là : années 1990, les pays riches sont plus démocratiques</p>
      {:else if e === 3}
        <span class="c13l-eti">Le mot exact</span>
        <p class="c13l-grand c13l-r">« Omitted variable bias »</p>
        <p class="c13l-gris">Un autre facteur pourrait déterminer à la fois le régime politique et la croissance.</p>
      {:else if e === 4}
        <span class="c13l-eti">Quelle variable ?</span>
        <p class="c13l-grand">L’histoire de chaque pays</p>
        <p class="c13l-gris">Des facteurs historiques, propres à chaque pays, qui agissent sur son économie et sur sa politique.</p>
      {:else if e === 5}
        <span class="c13l-eti">Leur solution</span>
        <p class="c13l-grand">Comparer chaque pays avec lui-même</p>
        <p class="c13l-gris">Pas les États-Unis avec la Colombie. La Colombie devient-elle plus démocratique quand elle s’enrichit ?</p>
      {:else if e === 6}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand c13l-r">La relation disparaît</p>
      {:else}
        <span class="c13l-eti">Leur figure 2</span>
        <p class="c13l-grand">De 1970 à 1995 : les pays qui s’enrichissent ne deviennent pas plus démocratiques</p>
        <p class="c13l-gris">Chaque point : la variation de la richesse et de la démocratie d’un pays.</p>
      {/if}
    {:else if partie === 'pape'}
      {#if e === 0}
        <span class="c13l-eti">L’article</span>
        <p class="c13l-ref" lang="en">Pape, R. A. (2003). The strategic logic of suicide terrorism. <em>American Political Science Review</em>, <em>97</em>(3), 343–361.</p>
      {:else if e === 1}
        <span class="c13l-eti">Les données</span>
        <p class="c13l-grand">Tous les attentats suicides du monde, de 1980 à 2001 : 188</p>
      {:else if e === 2}
        <span class="c13l-eti">La thèse</span>
        <p class="c13l-grand">Les attentats suicides servent à faire céder des démocraties</p>
      {:else if e === 3}
        <span class="c13l-eti">Ce qu’il observe</span>
        <p class="c13l-grand">Les campagnes visent le retrait de forces militaires d’un territoire</p>
      {:else if e === 4}
        <span class="c13l-eti">Ce qu’il observe</span>
        <p class="c13l-grand">Toutes visent un État démocratique</p>
        <p class="c13l-gris">Sa conclusion : l’occupation par une démocratie provoque les attentats suicides.</p>
      {:else}
        <span class="c13l-eti">Son tableau 1</span>
        <p class="c13l-grand">La liste de toutes les campagnes d’attentats suicides</p>
      {/if}
    {:else if partie === 'ars'}
      {#if e === 0}
        <span class="c13l-eti">La réfutation</span>
        <p class="c13l-ref" lang="en">Ansolabehere, S., Rodden, J., &amp; Snyder, J. M. (2008). The strength of issues: Using multiple measures to gauge preference stability, ideological constraint, and issue voting. <em>American Political Science Review</em>, <em>102</em>(2), 215–232.</p>
      {:else if e === 1}
        <span class="c13l-eti">Ce qu’on croyait depuis Converse</span>
        <p class="c13l-grand">Les électeurs ont des opinions incohérentes et instables</p>
      {:else if e === 2}
        <span class="c13l-eti">Leur thèse</span>
        <p class="c13l-grand c13l-r">C’est l’erreur de mesure de chaque question</p>
      {:else if e === 3}
        <span class="c13l-eti">Leur méthode</span>
        <p class="c13l-grand">La moyenne de plusieurs questions sur un même thème</p>
        <p class="c13l-gris">Une échelle, comme à la séance 9.</p>
      {:else if e === 4}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand">Plus il y a de questions, plus les opinions sont stables</p>
        <p class="c13l-gris">Presque autant que l’identification partisane.</p>
      {:else if e === 5}
        <span class="c13l-eti">Et le vote</span>
        <p class="c13l-grand">Les opinions expliquent beaucoup mieux le vote</p>
      {:else if e === 6}
        <span class="c13l-eti">Ce qu’ils disent de Converse</span>
        <p class="c13l-grand">Ses chiffres s’expliquent : beaucoup d’erreur de mesure, des opinions stables</p>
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
        <span class="c13l-eti">L’article</span>
        <p class="c13l-ref" lang="en">Converse, P. E. (1964). The nature of belief systems in mass publics. In D. E. Apter (Ed.), <em>Ideology and discontent</em>. Free Press.</p>
        <p class="c13l-gris">Un des textes les plus cités de la science politique.</p>
      {:else if e === 1}
        <span class="c13l-eti">Les données</span>
        <p class="c13l-grand">Les mêmes personnes, les mêmes questions, à deux ans d’intervalle</p>
        <p class="c13l-gris">1956, 1958, 1960.</p>
      {:else if e === 2}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand">13 personnes sur 20 restent du même côté. Le hasard en donnerait 10.</p>
      {:else if e === 3}
        <span class="c13l-eti">L’interprétation</span>
        <p class="c13l-grand">Beaucoup répondent comme à pile ou face</p>
      {:else}
        <span class="c13l-eti">La conclusion</span>
        <p class="c13l-grand">Une grande partie de l’électorat n’a pas de vraies opinions</p>
      {/if}
    {:else}
      {#if e === 0}
        <span class="c13l-eti">L’article</span>
        <p class="c13l-ref" lang="en">Reinhart, C. M., &amp; Rogoff, K. S. (2010). Growth in a time of debt. <em>American Economic Review</em>, <em>100</em>(2), 573–578.</p>
        <p class="c13l-gris">Ici, la version de travail du NBER.</p>
      {:else if e === 1}
        <span class="c13l-eti">La question</span>
        <p class="c13l-grand">La dette publique ralentit-elle la croissance ?</p>
      {:else if e === 2}
        <span class="c13l-eti">Les données</span>
        <p class="c13l-grand">44 pays, environ deux siècles</p>
      {:else if e === 3}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand">Au-delà de 90 %, la croissance médiane est plus faible d’environ un point</p>
        <p class="c13l-gris">Le résultat a été cité dans les débats sur l’austérité.</p>
      {:else if e === 4}
        <span class="c13l-eti">La méthode</span>
        <p class="c13l-grand">Chaque année est classée selon la dette : moins de 30 %, 30 à 60 %, 60 à 90 %, plus de 90 % du PIB</p>
      {:else}
        <span class="c13l-eti">Leur figure 2</span>
        <p class="c13l-grand">La croissance, pour chaque catégorie de dette</p>
        <p class="c13l-gris">À droite, plus de 90 % : la croissance la plus faible.</p>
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
</style>
