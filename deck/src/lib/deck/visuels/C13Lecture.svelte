<script>
  /**
   * Les quatre études de la partie « biais », lues dans le texte comme Blais
   * et Gélineau à la séance 8 (M8Article) : la première page, puis la
   * question, les données, le résultat et la conclusion surlignés là où ils
   * sont imprimés, puis « Qu'est-ce qui cloche ? », puis la réponse.
   *
   *   'messerli'  Messerli (2012), NEJM : la page web imprimée, p. 1-2;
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
  import { PAGES as PM, MOTS as MM } from '$lib/data/seance13_messerli.js';
  import { PAGES as PG, MOTS as MG } from '$lib/data/seance13_geddes.js';
  import { PAGES as PC, MOTS as MC } from '$lib/data/seance13_converse.js';
  import { PAGES as PR, MOTS as MR } from '$lib/data/seance13_rr.js';

  let { partie = 'messerli' } = $props();

  // q : le temps « Qu'est-ce qui cloche ? »; r : le temps de la réponse.
  const D = {
    messerli: {
      pages: PM, mots: MM, numeros: ['p. 1', 'p. 2'], nom: 'Messerli (2012)',
      src: (n) => `Messerli (2012), New England Journal of Medicine, 367, 1562-1564 · page web imprimée, ${n}`,
      etats: [
        { vue: 'page', passages: [{ phrase: 'Chocolate Consumption, Cognitive Function, and Nobel Laureates', ton: 'encre' }] },
        { passages: [{ phrase: 'I wondered whether there would be a correlation between a country\'s level of chocolate consumption and its population\'s cognitive function.' }] },
        { passages: [{ phrase: 'the total number of Nobel laureates per capita could serve as a surrogate end point' }] },
        { passages: [{ phrase: 'Data on per capita yearly chocolate consumption in 22 countries was obtained from Chocosuisse' }] },
        { passages: [{ phrase: 'There was a close, significant linear correlation (r=0.791, P<0.0001)' }] },
        { passages: [{ phrase: 'it would take about 0.4 kg of chocolate per capita per year to increase the number of Nobel laureates in a given country by 1.' }] },
        { passages: [{ phrase: 'it seems most likely that in a dose-dependent way, chocolate intake provides the abundant fertile ground needed for the sprouting of Nobel laureates.' }] },
        { passages: [{ phrase: 'it seems most likely that in a dose-dependent way, chocolate intake provides the abundant fertile ground needed for the sprouting of Nobel laureates.', ton: 'encre' }] },
        { passages: [{ phrase: 'Differences in socioeconomic status from country to country and geographic and climatic factors may play some role, but they fall short of fully explaining the close correlation observed.' }] },
        { passages: [{ phrase: 'Dr. Messerli reports regular daily chocolate consumption' }] }
      ],
      q: 7, r: 8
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

<M8Article etats={d.etats} pages={d.pages} mots={d.mots} numeros={d.numeros} premiere={1} nom={d.nom} {source}>
  {#snippet note(e)}
    {#if e === d.q}
      <span class="c13l-eti">À vous</span>
      <p class="c13l-q">Qu’est-ce qui cloche ?</p>
    {:else if e === d.r}
      <span class="c13l-eti c13l-r">La réponse</span>
      {#if partie === 'messerli'}
        <p class="c13l-grand c13l-r">Une variable omise : la richesse du pays</p>
        <p class="c13l-gris">Les pays riches mangent plus de chocolat, et ils financent plus de recherche. L’auteur écarte cette idée en une phrase, sans la mettre dans son analyse.</p>
      {:else if partie === 'geddes-a'}
        <p class="c13l-grand c13l-r">Un biais de sélection : des cas choisis selon le résultat</p>
        <p class="c13l-gris">Seulement des pays qui ont réussi. Et les pays qui répriment autant leurs syndicats, mais qui n’ont pas réussi ?</p>
      {:else if partie === 'converse'}
        <p class="c13l-grand c13l-r">Un biais de mesure : une seule question par enjeu</p>
        <p class="c13l-gris">Converse juge ses questions fiables. Ansolabehere, Rodden et Snyder (2008, APSR) montrent le contraire : avec plusieurs questions par enjeu, les opinions sont stables.</p>
      {:else}
        <p class="c13l-grand c13l-r">Un biais de simultanéité</p>
        <p class="c13l-gris">Une croissance faible fait aussi monter la dette : le PIB baisse, et la dette par rapport au PIB augmente. Qui cause qui ? L’article ne le teste pas.</p>
      {/if}
    {:else if partie === 'messerli'}
      {#if e === 0}
        <span class="c13l-eti">L’article</span>
        <p class="c13l-ref" lang="en">Messerli, F. H. (2012). Chocolate consumption, cognitive function, and Nobel laureates. <em>New England Journal of Medicine</em>, <em>367</em>, 1562–1564.</p>
        <p class="c13l-gris">Une des revues de médecine les plus prestigieuses au monde.</p>
      {:else if e === 1}
        <span class="c13l-eti">La question</span>
        <p class="c13l-grand">Plus un pays mange de chocolat, plus sa population est-elle intelligente ?</p>
      {:else if e === 2}
        <span class="c13l-eti">La mesure</span>
        <p class="c13l-grand">Les prix Nobel par habitant, comme mesure de l’intelligence d’un pays</p>
      {:else if e === 3}
        <span class="c13l-eti">Les données</span>
        <p class="c13l-grand">Le chocolat mangé par habitant, selon les associations de fabricants de chocolat</p>
      {:else if e === 4}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand">Une corrélation de 0,79, dans 23 pays</p>
      {:else if e === 5}
        <span class="c13l-eti">Le résultat, en clair</span>
        <p class="c13l-grand">0,4 kg de chocolat par habitant, par année : un prix Nobel de plus</p>
      {:else if e === 6}
        <span class="c13l-eti">La conclusion</span>
        <p class="c13l-grand">« Le plus probable » : le chocolat fournit le terreau où poussent les prix Nobel</p>
      {:else}
        <span class="c13l-eti">Déclaration de l’auteur</span>
        <p class="c13l-grand">Il mange du chocolat tous les jours, surtout du Lindt noir</p>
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
