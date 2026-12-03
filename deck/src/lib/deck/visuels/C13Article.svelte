<script>
  /**
   * Deux articles lus comme Blais et Gélineau à la séance 8 : la vraie page,
   * le passage surligné là où il est imprimé, une carte par-dessus
   * (M8Article, réutilisé avec d'autres pages).
   *
   *   partie 'ggl-a'   Gerber, Green et Larimer (2008), p. 33-40 : la
   *                    question, l'échantillon, le tirage au sort, les
   *                    groupes semblables (tableau 1), les quatre lettres;
   *          'lettre'  la lettre « Neighbors », annexe A, p. 46 (une image :
   *                    on vise un endroit, on ne surligne pas);
   *          'ggl-b'   le tableau 3 : une régression MCO, comme dans le
   *                    travail final, mais X a été tiré au sort;
   *          'pub'     le même document, p. 7 : la figure 1, le pic juste
   *                    au-dessus du seuil de 5 % (le biais de publication);
   *          'ab'      Arel-Bundock, Briggs, Doucouliagos, Mendoza Aviña et
   *                    Stanley (2022), I4R Discussion Paper 6, p. 3-11 : la
   *                    puissance des tests publiés en science politique.
   *
   * Chaque passage est le texte exact du document (article.js le retrouve;
   * un passage absent fait échouer la page). Pages et mots :
   * outils/seance13_article.py.
   */
  import M8Article from './M8Article.svelte';
  import { PAGES as PG, MOTS as MG } from '$lib/data/seance13_ggl.js';
  import { PAGES as PL, MOTS as ML } from '$lib/data/seance13_lettre.js';
  import { PAGES as PA, MOTS as MA } from '$lib/data/seance13_ab.js';

  let { partie = 'ggl-a' } = $props();

  const GA = [
    { vue: 'page', passages: [{ phrase: 'Social Pressure and Voter Turnout: Evidence from a Large-Scale Field Experiment', ton: 'encre' }] },
    { passages: [
      { phrase: 'Why do large numbers of people vote', ton: 'encre' },
      { phrase: 'citizens worry that others will think less of them if they fail to participate in elections' }
    ], focus: 1 },
    { passages: [{ phrase: 'The sample for the experiment was 180,002 households in the state of Michigan.' }] },
    { passages: [{ phrase: 'Households were randomly assigned to either the control group or one of four treatment groups' }, { phrase: 'one mailing 11 days prior to the primary election', ton: 'encre' }] },
    { passages: [
      { phrase: 'TABLE 1. Relationship between Treatment Group Assignment and Covariates', ton: 'encre' },
      { phrase: 'confirms that there is no relationship between a household’s experimental assignment and its average level of past electoral participation' }
    ] },
    { passages: [{ phrase: 'Each household in the treatment group received one of four mailings.' }] }
  ];

  const LE = [
    { passages: [], focus: { page: 0, y: 30 } },
    { passages: [], focus: { page: 0, y: 62 } }
  ];

  const GB = [
    { passages: [{ phrase: 'TABLE 3. OLS Regression Estimates of the Effects of Four Mail Treatments on Voter', ton: 'encre' }] },
    { passages: [
      { phrase: 'TABLE 3. OLS Regression Estimates of the Effects of Four Mail Treatments on Voter', ton: 'encre' },
      { phrase: 'Neighbors Treatment (Robust cluster standard errors)' }
    ], focus: 1 },
    { passages: [{ phrase: 'Neighbors Treatment (Robust cluster standard errors)' }] }
  ];

  const AB = [
    { vue: 'page', passages: [{ phrase: 'Quantitative Political Science Research is Greatly Underpowered', ton: 'encre' }] },
    { passages: [{ phrase: 'Statistical power is important to any discipline that practices null hypothesis significance testing, such as political science.' }] },
    { passages: [{ phrase: 'assembling a dataset of 16649 hypothesis tests, grouped in 351 meta-analyses' }] },
    { passages: [{ phrase: 'In essence, we calculate the power of each test to detect the consensus effect reported in its literature.' }] },
    { passages: [{ phrase: 'The median research result has about 10% power' }, { phrase: '10 statistical tests have at least 80% power.' }] },
    { passages: [{ phrase: 'On average, political methodologists believe that 66% of studies have at least 50% power, and 43% have at least 80% power.' }] },
    { passages: [{ phrase: 'While most research areas have median power below 10%, a substantial share has median power above 80%.' }] },
    { passages: [{ phrase: 'Differences of this size across meta-analyses are more likely due to differences in the magnitude and stability of the effects under study rather than to, for example, differences in sample sizes.' }] },
    { passages: [{ phrase: 'Power slowly increased from 1990 until about 2015.' }] }
  ];

  // Le biais de publication, dans les mêmes pages (p. 7, figure 1).
  // La figure 1 sans les pointillés rouges des seuils (ils cachaient les
  // pics, demande du professeur) : s13-ab-p5-net.png, et deux flèches vers
  // les pics, en pixels de l'image de la page (1367 × 2111).
  const FL = [
    { page: 4, de: [640, 800], a: [462, 874], t: 'seuil de 5 %' },
    { page: 4, de: [690, 900], a: [517, 948], t: 'seuil de 1 %' }
  ];
  const PUB = [
    { passages: [], focus: { page: 4, y: 55 } },
    { passages: [], focus: { page: 4, y: 55 }, fleches: FL },
    { passages: [{ phrase: 'Since reported findings are characterized by publication bias' }], fleches: FL }
  ];
  const PAPUB = PA.map((p, i) => (i === 4 ? { ...p, img: 's13-ab-p5-net.png' } : p));

  const DOCS = {
    'ggl-a': { etats: GA, pages: PG, mots: MG, premiere: 33 },
    lettre: { etats: LE, pages: PL, mots: ML, premiere: 46 },
    'ggl-b': { etats: GB, pages: PG, mots: MG, premiere: 33 },
    ab: { etats: AB, pages: PA, mots: MA, premiere: 3 },
    pub: { etats: PUB, pages: PAPUB, mots: MA, premiere: 3 }
  };
  const d = DOCS[partie];
  const ab = partie === 'ab' || partie === 'pub';
  const nom = ab ? 'Arel-Bundock et al. (2022)' : 'Gerber, Green et Larimer (2008)';
</script>

{#snippet source(p)}
  {#if ab}Arel-Bundock, Briggs, Doucouliagos, Mendoza Aviña et Stanley (2022), I4R Discussion Paper no 6, p. {p}{#if partie === 'pub' && p === 7}{' · lignes des seuils retirées, flèches ajoutées'}{/if}{:else}Gerber, Green et Larimer (2008), <em lang="en">American Political Science Review</em>, 102(1), p. {p}{/if}
{/snippet}

<M8Article etats={d.etats} pages={d.pages} mots={d.mots} premiere={d.premiere} {nom} {source} rail={partie !== 'lettre'}>
  {#snippet note(e)}
    {#if partie === 'ggl-a'}
      {#if e === 0}
        <span class="c13a-eti">L’article</span>
        <p class="c13a-ref" lang="en">Gerber, A. S., Green, D. P., &amp; Larimer, C. W. (2008). Social pressure and voter turnout: Evidence from a large-scale field experiment. <em>American Political Science Review</em>, <em>102</em>(1), 33–48.</p>
      {:else if e === 1}
        <span class="c13a-eti">La question</span>
        <p class="c13a-grand">Vote-t-on parce qu’on craint ce que les autres penseront de nous&#8239;?</p>
      {:else if e === 2}
        <span class="c13a-eti">Qui</span>
        <p class="c13a-grand">180&#8239;002 ménages du Michigan</p>
        <p class="c13a-gris">Avant l’élection primaire d’août 2006.</p>
      {:else if e === 3}
        <span class="c13a-eti">Le tirage au sort</span>
        <p class="c13a-grand">Le hasard décide qui reçoit quelle lettre</p>
        <p class="c13a-gris">99&#8239;999 ménages ne reçoivent rien (le groupe de contrôle). Environ 20&#8239;000 ménages reçoivent chacune des quatre lettres, 11&#8239;jours avant le vote.</p>
      {:else if e === 4}
        <span class="c13a-eti">Le tableau 1</span>
        <p class="c13a-grand">Avant les lettres, les cinq groupes se ressemblent</p>
        <p class="c13a-gris">Même âge, même part de femmes, même participation aux élections passées. Le tirage au sort a fonctionné.</p>
      {:else}
        <span class="c13a-eti">Les quatre lettres</span>
        <ol class="c13a-liste">
          <li>«&#8239;Votez, c’est votre devoir.&#8239;»</li>
          <li>«&#8239;Des chercheurs étudient votre participation.&#8239;»</li>
          <li>Qui a voté dans votre ménage.</li>
          <li class="c13a-r">Qui a voté chez vos voisins.</li>
        </ol>
      {/if}
    {:else if partie === 'lettre'}
      {#if e === 0}
        <span class="c13a-eti">La lettre «&#8239;Vos voisins&#8239;»</span>
        <p class="c13a-grand">«&#8239;Et si vos voisins savaient si vous avez voté&#8239;?&#8239;»</p>
      {:else}
        <span class="c13a-eti">La liste</span>
        <p class="c13a-grand">Qui a voté sur votre rue, en 2004</p>
        <p class="c13a-gris">Après la primaire, une liste à jour sera envoyée à tout le monde.</p>
      {/if}
    {:else if partie === 'ggl-b'}
      {#if e === 0}
        <span class="c13a-eti">Le tableau 3</span>
        <p class="c13a-grand">Une régression, comme dans votre travail final</p>
        <p class="c13a-gris">Y&#8239;: voter ou non (0 ou 1). X&#8239;: la lettre reçue.</p>
      {:else if e === 1}
        <span class="c13a-eti">La lettre «&#8239;Vos voisins&#8239;»</span>
        <p class="c13a-grand">Coefficient de 0,081</p>
        <p class="c13a-gris">8,1 points de participation de plus que le groupe de contrôle.</p>
      {:else}
        <span class="c13a-eti">La différence avec votre travail</span>
        <p class="c13a-grand">Ici, X a été tiré au sort</p>
        <p class="c13a-gris">Les groupes étaient semblables avant la lettre. L’écart vient de la lettre. On peut parler d’un effet.</p>
      {/if}
    {:else if partie === 'pub'}
      {#if e === 0}
        <span class="c13a-eti">La figure 1 · 16 649 résultats publiés</span>
        <p class="c13a-grand">Plus on va à droite, plus le résultat est significatif</p>
      {:else if e === 1}
        <span class="c13a-eti">Ce qu’on voit</span>
        <p class="c13a-grand">Un pic juste au-dessus des seuils de 5 % et de 1 %</p>
        <p class="c13a-gris">Sans sélection, la courbe descendrait en douceur.</p>
      {:else}
        <span class="c13a-eti">Le biais de publication</span>
        <p class="c13a-grand">Les résultats non significatifs sont moins souvent publiés</p>
        <p class="c13a-gris">Un biais de sélection : les revues retiennent surtout les résultats significatifs. Dans votre travail, rapportez aussi les résultats non significatifs. Arel-Bundock (2021), p. 160-161.</p>
      {/if}
    {:else}
      {#if e === 0}
        <span class="c13a-eti">L’article</span>
        <p class="c13a-ref" lang="en">Arel-Bundock, V., Briggs, R. C., Doucouliagos, H., Mendoza Aviña, M., &amp; Stanley, T. D. (2022). <em>Quantitative political science research is greatly underpowered</em>. I4R Discussion Paper No. 6.</p>
        <p class="c13a-gris">Publié depuis dans le <em>Journal of Politics</em>. Vincent Arel-Bundock est l’auteur de votre manuel.</p>
      {:else if e === 1}
        <span class="c13a-eti">La puissance statistique</span>
        <p class="c13a-grand">La chance qu’une étude trouve un effet qui existe vraiment</p>
      {:else if e === 2}
        <span class="c13a-eti">Les données</span>
        <p class="c13a-grand">16&#8239;649 tests, regroupés en 351 méta-analyses</p>
        <p class="c13a-gris">Une méta-analyse met ensemble toutes les études publiées sur une même question.</p>
      {:else if e === 3}
        <span class="c13a-eti">La méthode</span>
        <p class="c13a-grand">La moyenne de toutes les études sert d’estimé du vrai effet</p>
        <p class="c13a-gris">Puis, pour chaque étude&#8239;: avait-elle assez d’observations pour voir un effet de cette taille&#8239;?</p>
      {:else if e === 4}
        <span class="c13a-eti">Le résultat</span>
        <p class="c13a-grand">Une étude typique a environ 10&#8239;% de puissance</p>
        <p class="c13a-gris">1 test sur 10 atteint 80&#8239;%, le seuil qu’on recommande.</p>
      {:else if e === 5}
        <span class="c13a-eti">Ce que croyaient les spécialistes</span>
        <p class="c13a-grand">43&#8239;% des tests à 80&#8239;% de puissance</p>
        <p class="c13a-gris">131 spécialistes de méthodologie, sondés par les auteurs. La réalité&#8239;: environ 10&#8239;%.</p>
      {:else if e === 6}
        <span class="c13a-eti">Pas partout</span>
        <p class="c13a-grand">Certains domaines dépassent 80&#8239;% de puissance</p>
        <p class="c13a-gris">La plupart restent sous 10&#8239;%.</p>
      {:else if e === 7}
        <span class="c13a-eti">Pourquoi</span>
        <p class="c13a-grand">Beaucoup d’effets réels sont petits</p>
        <p class="c13a-gris">Selon les auteurs, les écarts entre domaines viennent surtout de la taille des effets étudiés, plus que de la taille des échantillons.</p>
      {:else}
        <span class="c13a-eti">Avec le temps</span>
        <p class="c13a-grand">La puissance augmente lentement depuis 1990</p>
      {/if}
    {/if}
  {/snippet}
</M8Article>

<style>
  .c13a-eti { font-size: 0.62em; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; color: var(--dk-gris); }
  .c13a-ref { margin: 0; font-size: 0.85em; line-height: 1.45; }
  .c13a-grand { margin: 0; font-size: 1.35em; font-weight: 700; line-height: 1.3; }
  .c13a-gris { margin: 0; font-size: 0.9em; color: var(--dk-gris); line-height: 1.4; }
  .c13a-liste { margin: 0; padding-left: 1.4em; font-size: 0.95em; line-height: 1.45; font-weight: 600; }
  .c13a-r { color: var(--dk-accent); }
</style>
