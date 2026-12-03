<script>
  /**
   * Les quatre études de la partie « biais », lues dans le texte comme Blais
   * et Gélineau à la séance 8 (M8Article) : la première page, puis la
   * question, les données, le résultat et la conclusion surlignés là où ils
   * sont imprimés, puis « Qu'est-ce qui cloche ? », puis la réponse.
   *
   *   'grodstein' Grodstein et al. (2000), Annals of Internal Medicine : les
   *               hormones semblent protéger le cœur (étude observationnelle);
   *   'whi'       l'essai aléatoire qui l'a contredite (JAMA, 2002), p. 321;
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
  import { PAGES as PGR, MOTS as MGR } from '$lib/data/seance13_grodstein.js';
  import { PAGES as PW, MOTS as MW } from '$lib/data/seance13_whi.js';
  import { PAGES as PG, MOTS as MG } from '$lib/data/seance13_geddes.js';
  import { PAGES as PC, MOTS as MC } from '$lib/data/seance13_converse.js';
  import { PAGES as PR, MOTS as MR } from '$lib/data/seance13_rr.js';

  let { partie = 'grodstein' } = $props();

  // q : le temps « Qu'est-ce qui cloche ? »; r : le temps de la réponse.
  const D = {
    grodstein: {
      pages: PGR, mots: MGR, numeros: ['p. 933', 'p. 935', 'p. 940'], nom: 'Grodstein et al. (2000)',
      src: (n) => `Grodstein, Manson, Colditz, Willett, Speizer et Stampfer (2000), Annals of Internal Medicine, 133, ${n}`,
      etats: [
        { vue: 'page', passages: [{ phrase: 'A Prospective, Observational Study of Postmenopausal Hormone', ton: 'encre' }] },
        { passages: [{ phrase: 'Prospective, observational cohort study.' }] },
        { passages: [{ phrase: 'Patients: 70 533 postmenopausal women' }] },
        { passages: [{ phrase: 'relative risk, 0.61 [95% CI, 0.52 to 0.71]' }] },
        { passages: [{ phrase: 'Postmenopausal hormone use appears to decrease risk for major coronary events' }] },
        { passages: [{ phrase: 'The following confounding variables' }] },
        { passages: [{ phrase: 'The following confounding variables', ton: 'encre' }] },
        { passages: [
          { phrase: 'participants in the Nurses’ Health Study choose whether to take hormone therapy.', ton: 'encre' },
          { phrase: 'confounding by lifestyle or health practice probably does not explain our observations.' }
        ], focus: 1 },
        { passages: [{ phrase: 'Ongoing randomized clinical trials such as the' }] }
      ],
      q: 6, r: 7
    },
    whi: {
      pages: PW, mots: MW, numeros: ['p. 321'], nom: 'WHI (2002)', rail: false,
      src: () => `Writing Group for the Women’s Health Initiative Investigators (2002), JAMA, 288, p. 321`,
      etats: [
        { vue: 'page', passages: [{ phrase: 'Risks and Benefits of Estrogen Plus Progestin', ton: 'encre' }] },
        { passages: [{ phrase: 'Despite decades of accumulated observational evidence' }] },
        { passages: [{ phrase: 'a randomized controlled primary prevention trial (planned duration, 8.5 years) in which 16 608' }] },
        { passages: [{ phrase: 'CHD, 1.29' }] },
        { passages: [{ phrase: 'The trial was stopped early based on health risks that exceeded health benefits' }] }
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
      <span class="c13l-eti c13l-r">La réponse</span>
      {#if partie === 'grodstein'}
        <p class="c13l-grand c13l-r">Une variable omise</p>
        <p class="c13l-gris">Les femmes choisissent elles-mêmes de prendre des hormones. Celles qui le font sont différentes. Les auteurs l’envisagent, puis l’écartent.</p>
      {:else if partie === 'geddes-a'}
        <p class="c13l-grand c13l-r">Un biais de sélection : des cas choisis selon le résultat</p>
        <p class="c13l-gris">Seulement des pays qui ont réussi. Et les pays qui répriment autant leurs syndicats, mais qui n’ont pas réussi ?</p>
      {:else if partie === 'converse'}
        <p class="c13l-grand c13l-r">Un biais de mesure : une seule question par enjeu</p>
        <p class="c13l-gris">Converse juge ses questions fiables. Ansolabehere, Rodden et Snyder (2008, APSR) montrent le contraire : avec plusieurs questions par enjeu, les opinions sont stables.</p>
      {:else}
        <p class="c13l-grand c13l-r">Un biais de simultanéité</p>
        <p class="c13l-gris">La dette est mesurée en pourcentage du PIB. Si l’économie ralentit, le PIB recule et ce pourcentage monte, même sans un dollar de plus emprunté. La croissance agit donc sur la dette. Qui cause qui ? L’article ne le teste pas.</p>
      {/if}
    {:else if partie === 'grodstein'}
      {#if e === 0}
        <span class="c13l-eti">L’article</span>
        <p class="c13l-ref" lang="en">Grodstein, F., Manson, J. E., Colditz, G. A., Willett, W. C., Speizer, F. E., &amp; Stampfer, M. J. (2000). A prospective, observational study of postmenopausal hormone therapy and primary prevention of cardiovascular disease. <em>Annals of Internal Medicine</em>, <em>133</em>(12), 933–941.</p>
        <p class="c13l-gris">Une grande revue de médecine. L’étude des infirmières de Harvard, 20 ans de suivi.</p>
      {:else if e === 1}
        <span class="c13l-eti">Le devis</span>
        <p class="c13l-grand">Une étude observationnelle</p>
        <p class="c13l-gris">Personne ne tire au sort qui prend des hormones. Les femmes décident elles-mêmes.</p>
      {:else if e === 2}
        <span class="c13l-eti">Les données</span>
        <p class="c13l-grand">70 533 infirmières, suivies de 1976 à 1996</p>
      {:else if e === 3}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand">Chez celles qui prennent des hormones : 39 % moins de problèmes coronariens</p>
        <p class="c13l-gris">Un risque relatif de 0,61.</p>
      {:else if e === 4}
        <span class="c13l-eti">La conclusion</span>
        <p class="c13l-grand">Les hormones semblent protéger le cœur</p>
      {:else if e === 5}
        <span class="c13l-eti">Les contrôles</span>
        <p class="c13l-grand">L’âge, le poids, le tabac, la tension, le diabète, le cholestérol…</p>
        <p class="c13l-gris">Exactement ce que vous faites dans votre travail final.</p>
      {:else}
        <span class="c13l-eti">La suite</span>
        <p class="c13l-grand">Ils annoncent eux-mêmes l’essai aléatoire en cours</p>
        <p class="c13l-gris">Le Women’s Health Initiative. Ses résultats sortent deux ans plus tard.</p>
      {/if}
    {:else if partie === 'whi'}
      {#if e === 0}
        <span class="c13l-eti">Deux ans plus tard</span>
        <p class="c13l-ref" lang="en">Writing Group for the Women’s Health Initiative Investigators (2002). Risks and benefits of estrogen plus progestin in healthy postmenopausal women. <em>JAMA</em>, <em>288</em>(3), 321–333.</p>
      {:else if e === 1}
        <span class="c13l-eti">Le point de départ</span>
        <p class="c13l-grand">Des décennies d’études observationnelles</p>
      {:else if e === 2}
        <span class="c13l-eti">Le devis</span>
        <p class="c13l-grand">Un essai aléatoire : 16 608 femmes</p>
        <p class="c13l-gris">Le hasard décide qui reçoit les hormones, et qui reçoit un placebo.</p>
      {:else if e === 3}
        <span class="c13l-eti">Le résultat</span>
        <p class="c13l-grand c13l-r">29 % plus de problèmes coronariens chez celles qui prennent les hormones</p>
        <p class="c13l-gris">Un risque relatif de 1,29.</p>
      {:else}
        <span class="c13l-eti">La suite</span>
        <p class="c13l-grand">L’essai est arrêté avant la fin : les risques dépassent les bénéfices</p>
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
