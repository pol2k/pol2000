<script>
  /**
   * POL-2000 — Séance 13 · Les biais
   * Jeudi 3 décembre 2026, 15h30–18h20. Le dernier cours qui enseigne du
   * nouveau : le 10 décembre, révision, puis l'examen 3.
   *
   * Doctrine : moins de texte, plus de figure; on reste en surface, et chaque
   * diapo se dit en une phrase.
   *
   * Le fil (refait le 2 décembre au soir, à la demande du professeur : toute
   * la séance porte sur les biais). 1. Les biais (Arel-Bundock 2021, ch. 8 à
   * 11), un gabarit (C13Biais : schéma à gauche, jauge « vrai effet / ce que
   * trouve la régression » à droite). Pour chaque biais, quatre temps, à la
   * demande du professeur : une vraie étude et « Qu'est-ce qui cloche ? »
   * (C13Lecture : la vraie page, comme Blais et Gélineau à la séance 8, la
   * réponse au dernier clic), l'explication, puis comment
   * l'éviter (C13Eviter). Les pompiers (le livre), une variable
   * omise en science politique, le sens du biais (C13Sens, p. 154-155); la
   * sélection, puis le biais de publication lu dans Arel-Bundock et al.
   * (2022), figure 1; la mesure, puis une échelle plutôt qu'une question; la
   * simultanéité, puis les deux vagues de la CES (C13Vagues); « Quel
   * biais ? » (C13Quiz). Pause. 2. Le travail final : une association, pas
   * une cause; quatre biais, quatre questions pour les limites; l'atelier.
   * 3. Si le temps le permet : les expériences (le problème fondamental,
   * Gerber, Green et Larimer, la puissance), telles que construites plus tôt
   * le même jour.
   *
   * Les chiffres calculés viennent de src/lib/data/seance13c.js
   * (outils/seance13c_data.R). Les chiffres des articles sont cités, jamais
   * présentés comme une sortie de R.
   */
  import { base } from '$app/paths';
  import Deck from '$lib/deck/Deck.svelte';
  import Slide from '$lib/deck/Slide.svelte';
  import Session from '$lib/deck/visuels/Session.svelte';
  import M11Liste from '$lib/deck/visuels/M11Liste.svelte';
  import M11Carrefour from '$lib/deck/visuels/M11Carrefour.svelte';
  import C13Mondes from '$lib/deck/visuels/C13Mondes.svelte';
  import C13Biais from '$lib/deck/visuels/C13Biais.svelte';
  import C13Hasards from '$lib/deck/visuels/C13Hasards.svelte';
  import Goa from '$lib/deck/visuels/Goa.svelte';
  import C13Atelier from '$lib/deck/visuels/C13Atelier.svelte';
  import C13Lecture from '$lib/deck/visuels/C13Lecture.svelte';
  import C13Eviter from '$lib/deck/visuels/C13Eviter.svelte';
  import C13Sens from '$lib/deck/visuels/C13Sens.svelte';
  import C13Vagues from '$lib/deck/visuels/C13Vagues.svelte';
  import C13Quiz from '$lib/deck/visuels/C13Quiz.svelte';
  import C13Ecart from '$lib/deck/visuels/C13Ecart.svelte';
  import C13Controle from '$lib/deck/visuels/C13Controle.svelte';
  import C13Ggl from '$lib/deck/visuels/C13Ggl.svelte';
  import C13Article from '$lib/deck/visuels/C13Article.svelte';
  import { DEVOIRS, EVALUATIONS } from '$lib/data/cours.js';

  // Le GOA de l'atelier (Medeiros 2021 refait avec la CES 2025) : X, Y,
  // quatre contrôles, et l'identification partisane, dans la CES mais pas
  // dans le modèle. Arête 0 : X → Y.
  const GOA_ATELIER = {
    x: 'populiste', y: 'conservateur',
    noeuds: [
      { id: 'age', label: 'Âge', x: 0, y: 0 },
      { id: 'femme', label: 'Femme', x: 380, y: 0 },
      { id: 'universitaire', label: 'Diplôme\nuniversitaire', x: 760, y: 0 },
      { id: 'quebec', label: 'Québec', x: 1140, y: 0 },
      { id: 'pid', label: 'Identification\npartisane', x: 1520, y: 0 },
      { id: 'populiste', label: 'Les politiciens ne\nse soucient pas\ndes gens (X)', x: 260, y: 470 },
      { id: 'conservateur', label: 'Sentiment envers\nle Parti\nconservateur (Y)', x: 1260, y: 470 }
    ],
    aretes: [
      ['populiste', 'conservateur'],
      ['age', 'populiste'], ['age', 'conservateur'],
      ['femme', 'populiste'], ['femme', 'conservateur'],
      ['universitaire', 'populiste'], ['universitaire', 'conservateur'],
      ['quebec', 'populiste'], ['quebec', 'conservateur'],
      ['pid', 'populiste'], ['pid', 'conservateur']
    ]
  };
  const TOTAL = 56;
  const dc = DEVOIRS.find((d) => d.seance === 13);
  const ex3 = EVALUATIONS.find((v) => v.id === 'examen3');
  const tf = EVALUATIONS.find((v) => v.id === 'final');
  const jour = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('fr-CA', { weekday: 'long', day: 'numeric', month: 'long' });
  const D = 'POL-2000 · séance 13 · jeu 3 déc';
</script>

<svelte:head>
  <title>POL-2000 · Séance 13 · Les biais</title>
</svelte:head>

<Deck total={TOTAL} logo="{base}/img/ulaval-logo.png">
  {#snippet children()}

    <!-- ================= OUVERTURE ================= -->

    <Slide fond="encre" bandeau="Laurence-Olivier M. Foisy" droite={D}>
      <div class="titre">
        <p class="surtitre e">POL-2000 · Méthodologie quantitative</p>
        <h1 class="e">Les biais</h1>
        <hr class="filet" />
        <p class="lead e">Séance 13 · jeudi 3 décembre 2026</p>
      </div>
      <div class="entete-ul e">
        <img src="{base}/img/ulaval-logo.png" alt="Université Laval" />
        <span class="sep"></span>
        <span class="dept">Département de science politique<br />Faculté des sciences sociales</span>
        <span class="session">Automne 2026</span>
      </div>
    </Slide>

    <Slide bandeau="Où on en est" droite={D}>
      <Session ici={13} />
    </Slide>

    <!-- ================= 1. LES BIAIS ================= -->

    <Slide fond="encre" bandeau="Les biais" droite={D}>
      <h1 class="e">1. Les biais</h1>
      <hr class="filet" />
      <p class="lead e">Quatre études publiées dans de grandes revues, et les recherches plus récentes qui ont souligné leurs biais. Arel-Bundock (2021), chapitres 8 à 11.</p>
    </Slide>

    <Slide bandeau="Les biais · étude 1 de 4" droite={D}>
      <C13Lecture partie="lipset" />
    </Slide>

    <Slide bandeau="Les biais · étude 1 de 4 · 49 ans plus tard" droite={D}>
      <C13Lecture partie="ajry" />
    </Slide>

    <Slide bandeau="Variable omise" droite={D}>
      <h2 class="e">Le biais par variable omise</h2>
      <C13Biais type="lipset" />
    </Slide>

    <Slide bandeau="Variable omise" droite={D}>
      <h2 class="e">Une variable omise, en science politique</h2>
      <C13Biais type="omise" />
    </Slide>

    <Slide bandeau="Variable omise" droite={D}>
      <h2 class="e">Le sens du biais</h2>
      <C13Sens />
    </Slide>

    <Slide bandeau="Variable omise · l’éviter" droite={D}>
      <h2 class="e">Comment éviter le biais par variable omise ?</h2>
      <C13Eviter biais="omise" />
    </Slide>

    <Slide bandeau="Les biais · étude 2 de 4" droite={D}>
      <C13Lecture partie="pape" />
    </Slide>

    <Slide bandeau="Sélection" droite={D}>
      <h2 class="e">Le biais de sélection</h2>
      <C13Biais type="selection" />
    </Slide>

    <Slide bandeau="Sélection · le biais de publication" droite={D}>
      <C13Article partie="pub" />
    </Slide>

    <Slide bandeau="Sélection · l’éviter" droite={D}>
      <h2 class="e">Comment éviter le biais de sélection ?</h2>
      <C13Eviter biais="selection" />
    </Slide>

    <Slide bandeau="Les biais · étude 3 de 4" droite={D}>
      <C13Lecture partie="converse" />
    </Slide>

    <Slide bandeau="Les biais · étude 3 de 4 · la réfutation" droite={D}>
      <C13Lecture partie="ars" />
    </Slide>

    <Slide bandeau="Mesure" droite={D}>
      <h2 class="e">Le biais de mesure</h2>
      <C13Biais type="mesure" />
    </Slide>

    <Slide bandeau="Mesure" droite={D}>
      <h2 class="e">Une échelle plutôt qu’une question</h2>
      <C13Biais type="echelle" />
    </Slide>

    <Slide bandeau="Mesure · l’éviter" droite={D}>
      <h2 class="e">Comment éviter le biais de mesure ?</h2>
      <C13Eviter biais="mesure" />
    </Slide>

    <Slide bandeau="Les biais · étude 4 de 4" droite={D}>
      <C13Lecture partie="rr" />
    </Slide>

    <Slide bandeau="Simultanéité" droite={D}>
      <h2 class="e">Le biais de simultanéité</h2>
      <C13Biais type="simultaneite" />
    </Slide>

    <Slide bandeau="Simultanéité · l’éviter" droite={D}>
      <h2 class="e">Comment éviter le biais de simultanéité ?</h2>
      <C13Eviter biais="simultaneite" />
    </Slide>

    <Slide bandeau="Simultanéité · la CES" droite={D}>
      <h2 class="e">Mesurer X avant Y</h2>
      <C13Vagues />
    </Slide>

    <Slide bandeau="Deux usages du hasard" droite={D}>
      <h2 class="e">Un échantillon aléatoire n’est pas une expérience</h2>
      <C13Hasards />
    </Slide>

    <Slide bandeau="Quel biais ?" droite={D}>
      <h2 class="e">Quel biais ?</h2>
      <C13Quiz />
    </Slide>

    <Slide fond="encre" bandeau="Pause" droite={D}>
      <h1 class="e">Pause</h1>
      <hr class="filet" />
      <p class="lead e">Ensuite : votre travail final, puis, si le temps le permet, les expériences.</p>
    </Slide>

    <!-- ================= 2. VOTRE TRAVAIL FINAL ================= -->

    <Slide fond="encre" bandeau="Travail final" droite={D}>
      <h1 class="e">2. Votre travail final</h1>
      <hr class="filet" />
      <p class="lead e">Un article, section par section. On suit Medeiros (2021), puis on fait notre version avec la CES 2025.</p>
    </Slide>

    <Slide bandeau="Travail final · le gabarit" droite={D}>
      <C13Lecture partie="gabarit-a" />
    </Slide>

    <Slide bandeau="Travail final · le GOA" droite={D}>
      <h2 class="e">5 · Notre GOA</h2>
      <Goa graphe={GOA_ATELIER} taille={0.9} haut="50vh" temps={[
        { voir: ['populiste', 'conservateur'], aretes: [0], verdict: false, note: 'X et Y' },
        { verdict: false, note: 'Ce qui pourrait agir à la fois sur X et sur Y' },
        { controles: ['age', 'femme', 'universitaire', 'quebec'], accent: ['pid'], verdict: false, note: 'Encadré : contrôlé. En rouge : dans la CES, pas dans notre modèle.' }
      ]} />
    </Slide>

    <Slide bandeau="Atelier" droite={D}>
      <h2 class="e">5 · On code, dans Positron</h2>
      <div class="serre"><M11Liste items={[
        { t: 'La question', g: 'Medeiros (2021, Revue canadienne de science politique) : les attitudes populistes et le vote en 2015. Et en 2025 ?' },
        { t: 'Y et X', g: 'Y : le sentiment envers le Parti conservateur (0 à 100). X : « Les politiciens ne se soucient pas des gens ».' },
        { t: 'Les contrôles', g: 'Âge, femme, diplôme universitaire, Québec, avec case_when(), comme à la séance 4.' },
        { t: 'Deux modèles, un tableau', g: 'lm(Y ~ X), puis lm(Y ~ X + contrôles), puis modelsummary().' }
      ]} /></div>
    </Slide>

    <Slide bandeau="Travail final · le gabarit" droite={D}>
      <C13Lecture partie="gabarit-b" />
    </Slide>

    <Slide bandeau="Travail final · nos résultats" droite={D}>
      <h2 class="e">6 · Résultats : décrire Y et X</h2>
      <C13Atelier vue="graphiques" />
    </Slide>

    <Slide bandeau="Travail final · nos résultats" droite={D}>
      <h2 class="e">6 · Résultats : le tableau de régression</h2>
      <C13Atelier vue="tableau" />
    </Slide>

    <Slide bandeau="Travail final · le gabarit" droite={D}>
      <C13Lecture partie="gabarit-c" />
    </Slide>

    <Slide bandeau="Travail final" droite={D}>
      <h2 class="e">7 · Discussion : une association, pas une cause</h2>
      <div class="visuel ecrire">
        <div class="col-t">À éviter</div><div class="col-t rouge">À écrire</div>
        <div class="non">« La scolarité augmente l’intérêt pour la politique. »</div>
        <div class="oui">« Les personnes plus scolarisées s’intéressent davantage à la politique, à âge et sexe égaux. »</div>
        <div class="non">« L’effet de la scolarité est de 0,3. »</div>
        <div class="oui">« Une année de scolarité de plus est associée à 0,3 point d’intérêt de plus. »</div>
        <div class="non">« Nos résultats prouvent que… »</div>
        <div class="oui">« Nos résultats sont compatibles avec l’idée que… »</div>
      </div>
      <p class="source e">Exemple fictif.</p>
    </Slide>

    <Slide bandeau="Travail final · des limites" droite={D}>
      <h2 class="e">8 · Limites : quatre biais, quatre questions</h2>
      <div class="serre"><M11Liste items={[
        { t: 'Variable omise : quelle variable de mon GOA manque dans la CES ?', g: 'Dans quel sens fausse-t-elle mon coefficient ? Regardez les signes de ses deux flèches.' },
        { t: 'Sélection : qui manque dans mes données ?', g: 'Un sondage en ligne, des personnes qui acceptent de répondre, des valeurs manquantes.' },
        { t: 'Mesure : mes variables mesurent-elles bien mes concepts ?', g: 'Une seule question, ou une échelle ?' },
        { t: 'Simultanéité : Y pourrait-il agir sur X ?', g: 'Si oui, la CES permet-elle de mesurer X avant Y ?' }
      ]} /></div>
    </Slide>

    <!-- ================= 3. SI LE TEMPS LE PERMET : LES EXPÉRIENCES ================= -->

    <Slide fond="encre" bandeau="Les expériences" droite={D}>
      <h1 class="e">3. Si le temps le permet : les expériences</h1>
      <hr class="filet" />
      <p class="lead e">Le hasard contre les biais. Arel-Bundock (2021), chapitres 7 et 12.</p>
    </Slide>

    <Slide bandeau="Rappel · séance 11" droite={D}>
      <h2 class="e">L’université rend-elle Marie plus intéressée par la politique&#8239;?</h2>
      <M11Carrefour />
    </Slide>

    <Slide bandeau="Le problème fondamental" droite={D}>
      <h2 class="e">Si on pouvait voir les deux mondes</h2>
      <C13Mondes mode="dieu" />
    </Slide>

    <Slide bandeau="Le problème fondamental" droite={D}>
      <h2 class="e">Dans la vraie vie</h2>
      <C13Mondes mode="cache" />
    </Slide>

    <Slide bandeau="Le problème fondamental" droite={D}>
      <h2 class="e">On n’observe jamais les deux mondes pour la même personne</h2>
      <M11Liste items={[
        { t: 'L’effet de la crise de 2009 sur l’Aube dorée, en Grèce', g: 'On ne verra jamais la Grèce sans la crise.' },
        { t: 'L’effet du doctorat sur le revenu de Vincent Arel-Bundock', g: 'On ne verra jamais le Vincent qui a arrêté ses études plus tôt.' },
        { t: 'L’effet d’une thérapie cognitivo-comportementale sur une personne', g: 'On ne verra jamais la même personne, au même moment, sans la thérapie.' }
      ]} />
      <p class="source e">Exemples d’Arel-Bundock (2021), p. 139-140.</p>
    </Slide>

    <Slide bandeau="Comparer deux groupes" droite={D}>
      <h2 class="e">Comparer deux groupes, quand chacun choisit</h2>
      <C13Mondes mode="choix" />
    </Slide>

    <Slide bandeau="Le hasard" droite={D}>
      <h2 class="e">À pile ou face</h2>
      <C13Mondes mode="piece" />
    </Slide>

    <Slide bandeau="Le hasard" droite={D}>
      <h2 class="e">Et si la pièce était tombée autrement&#8239;?</h2>
      <C13Mondes mode="relance" />
    </Slide>

    <Slide bandeau="Le problème fondamental" droite={D}>
      <h2 class="e">Ce que contient l’écart entre deux groupes</h2>
      <C13Ecart />
    </Slide>

    <Slide bandeau="Contrôler ou tirer au sort" droite={D}>
      <h2 class="e">Une régression rend égal ce qu’on a mesuré. Le hasard rend tout égal.</h2>
      <C13Controle />
    </Slide>

    <Slide fond="encre" bandeau="Une vraie expérience" droite={D}>
      <h1 class="e">Une vraie expérience</h1>
      <hr class="filet" />
      <p class="lead e">Gerber, Green et Larimer (2008), American Political Science Review.</p>
    </Slide>

    <Slide bandeau="Une vraie expérience · l’article" droite={D}>
      <C13Article partie="ggl-a" />
    </Slide>

    <Slide bandeau="Une vraie expérience · la lettre" droite={D}>
      <C13Article partie="lettre" />
    </Slide>

    <Slide bandeau="Une vraie expérience · les résultats" droite={D}>
      <h2 class="e">La pression sociale fait-elle voter&#8239;?</h2>
      <C13Ggl />
    </Slide>

    <Slide bandeau="Une vraie expérience · le tableau 3" droite={D}>
      <C13Article partie="ggl-b" />
    </Slide>

    <Slide bandeau="Une vraie expérience" droite={D}>
      <h2 class="e">Pourquoi ne pas tout décider à pile ou face&#8239;?</h2>
      <M11Liste items={[
        { t: 'On ne peut pas donner un sexe, un âge ou un pays de naissance à pile ou face', g: 'On peut comparer des hommes et des femmes. On ne peut pas décider au hasard qui sera une femme.' },
        { t: 'Certaines choses ne doivent pas être imposées au hasard', g: 'Une guerre, une crise économique, un décrochage scolaire.' },
        { t: 'Le passé ne se refait pas', g: 'On ne relancera pas l’élection de 2025.' },
        { t: 'Une expérience n’est pas toujours la vraie vie', g: 'Ce qui marche au Michigan en 2006 marche-t-il au Québec aujourd’hui ?' }
      ]} />
    </Slide>

    <Slide fond="encre" bandeau="La puissance" droite={D}>
      <h1 class="e">La puissance statistique</h1>
      <hr class="filet" />
      <p class="lead e">Arel-Bundock, Briggs, Doucouliagos, Mendoza Aviña et Stanley, «&#8239;Quantitative Political Science Research is Greatly Underpowered&#8239;».</p>
    </Slide>

    <Slide bandeau="La puissance · l’article" droite={D}>
      <C13Article partie="ab" />
    </Slide>

    <Slide bandeau="La puissance" droite={D}>
      <h2 class="e">Ce que ça veut dire</h2>
      <div class="serre"><M11Liste items={[
        { t: 'Une étude seule peut rater un effet qui existe', g: 'Beaucoup d’effets réels sont petits, et les données coûtent cher. Chaque équipe fait avec ce qu’elle a.' },
        { t: 'Mises ensemble, les études s’approchent du vrai effet', g: 'C’est ce que fait une méta-analyse. C’est aussi comme ça que cet article a pu mesurer la puissance.' },
        { t: 'Et votre travail final ?', g: 'Des milliers de répondants de la CES : votre puissance est bonne. Votre limite est ailleurs : la causalité.' }
      ]} /></div>
    </Slide>

    <!-- ================= FIN ================= -->

    <Slide bandeau="Avant la prochaine séance" droite={D}>
      <h2 class="e">Avant la prochaine séance</h2>
      <div class="visuel avant">
        <div class="tuile rouge-b">
          <span class="poids">{ex3.poids}&#8239;%</span>
          <strong>{ex3.court}</strong>
          <span>{jour(ex3.date)}, {ex3.heure}</span>
          <span>{ex3.mode}</span>
        </div>
        <div class="tuile">
          <span class="poids">{tf.poids}&#8239;%</span>
          <strong>{tf.court === 'Final' ? 'Travail final' : tf.court}</strong>
          <span>À remettre {jour(tf.date)}, {tf.heure}</span>
        </div>
        <a class="tuile" href={dc.url} target="_blank" rel="noopener">
          <img src="{base}/img/datacamp.png" alt="Datacamp" />
          <strong>Datacamp</strong>
          <span>{dc.cours} · {dc.chapitre}</span>
        </a>
        <div class="tuile">
          <strong>Pour aller plus loin</strong>
          <span>Arel-Bundock (2021), chapitres 8 à 11.</span>
        </div>
      </div>
    </Slide>

    <Slide fond="encre" bandeau="Laurence-Olivier M. Foisy" droite={D}>
      <div class="titre merci">
        <h1 class="e">Merci.</h1>
        <hr class="filet" />
      </div>
      <div class="entete-ul e">
        <img src="{base}/img/ulaval-logo.png" alt="Université Laval" />
        <span class="sep"></span>
        <span class="dept">Département de science politique<br />Faculté des sciences sociales</span>
        <span class="session">POL-2000 · Automne 2026</span>
      </div>
    </Slide>

  {/snippet}
</Deck>

<style>
.titre { padding-bottom: 5.2em; }
.entete-ul { position: absolute; left: 0; right: 0; bottom: 0; display: flex; align-items: center; gap: 1.2em;
    background: #fff; color: var(--dk-encre); padding: 0.8em 2.6em 0.8em 2.6em; border-top: 6px solid var(--dk-accent); }
.entete-ul img { height: 2.6em; width: auto; display: block; }
.entete-ul .sep { width: 2px; align-self: stretch; background: var(--dk-encre); }
.entete-ul .dept { font-size: 0.62em; letter-spacing: 0.12em; text-transform: uppercase; line-height: 1.45; font-weight: 600; }
.entete-ul .session { margin-left: auto; font-size: 0.72em; letter-spacing: 0.16em; text-transform: uppercase; color: var(--dk-accent); font-weight: 600; }
.merci h1 { font-size: 3.4em; }

.source { margin-top: 0.8em; font-size: 0.8em; color: var(--dk-gris); }
.serre6 { font-size: 0.74em; width: 100%; }
.definition { margin: 2.2em auto 0; max-width: 46em; display: flex; flex-direction: column; gap: 1em; }
.definition .grosse { font-size: 1.9em; font-weight: 700; line-height: 1.25; margin: 0; }
.chiffres { width: 100%; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.2em; margin: 1.2em auto 0; }
.ecrire { width: 100%; max-width: 60em; margin: 0.8em auto 0; display: grid; grid-template-columns: 1fr 1fr; gap: 0.7em 1.4em; font-size: 0.9em; }
.ecrire .col-t { font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; font-size: 0.8em; color: var(--dk-gris); border-bottom: 2px solid var(--dk-encre); padding-bottom: 0.3em; }
.ecrire .col-t.rouge { color: var(--dk-accent); border-color: var(--dk-accent); }
.ecrire .non { color: var(--dk-gris); text-decoration: line-through; text-decoration-thickness: 2px; padding: 0.4em 0; }
.ecrire .oui { font-weight: 600; padding: 0.4em 0; }
.serre { font-size: 0.82em; width: 100%; }

.avant { width: 100%; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.2em; margin: 1.2em auto 0; }
.tuile .poids { font-size: 2.2em; font-weight: 700; line-height: 1; color: var(--dk-accent); }
.tuile { border: 3px solid var(--dk-encre); padding: 1.2em 1.3em; display: flex; flex-direction: column; gap: 0.5em; color: inherit; text-decoration: none; }
.tuile.rouge-b { border-color: var(--dk-accent); }
.tuile img { height: 2.4em; width: auto; align-self: flex-start; }
.tuile strong { font-size: 1.3em; }
.tuile span { font-size: 0.9em; color: var(--dk-gris); }
</style>
