<script>
  /**
   * POL-2000 — Séance 13 · Les biais
   * Jeudi 3 décembre 2026, 15h30–18h20.
   *
   * Doctrine : moins de texte, plus de figure. Une idée par diapo, une phrase
   * parlée au plus; le reste se dessine et bouge.
   *
   * Le fil. Les quatre biais d'Arel-Bundock (2021, chapitres 8 à 11), dans
   * l'ordre du cours 14 de l'hiver 2024 : variable omise, sélection, mesure,
   * simultanéité. Chaque biais a sa métaphore qui bouge (des marionnettes,
   * un tamis et la porte d'une revue, des points qui glissent et une vanne
   * qui fuit, deux roues dentées), puis une simulation dans R où l'on connaît
   * le vrai effet. Les liens avec la session : les deux règles de la séance
   * 11 (la variable omise, c'est la règle 2 non respectée), les deux mondes
   * (la sélection dans le traitement), la fiabilité de la séance 9 (plusieurs
   * questions réduisent le biais de mesure), l'acyclique de la séance 11 (la
   * simultanéité ne se dessine pas). Pause après la sélection. Ensuite un
   * exercice « Quel biais ? », puis le point 8 des consignes du travail
   * final (des limites) : quatre questions à poser à son GOA.
   *
   * Sources. Arel-Bundock, V. (2021), Analyse causale et méthodes
   * quantitatives, chapitres 8 à 11 (exemples, vocabulaire, simulations).
   * Le cours 14 « Les biais » d'Adrien Cloutier (hiver 2024), qui donne
   * l'ordre et les exemples (pompiers, prix d'une auto, garages, Projet
   * Quorum, simultanéité).
   *
   * Les sorties de R viennent de src/lib/data/seance13.js
   * (outils/seance13_data.R); les graphes, de src/lib/data/seance13-goa.js
   * (ouvert ou fermé calculé par goa.js, testé dans goa.test.js).
   */
  import { base } from '$app/paths';
  import Deck from '$lib/deck/Deck.svelte';
  import Slide from '$lib/deck/Slide.svelte';
  import Session from '$lib/deck/visuels/Session.svelte';
  import Goa from '$lib/deck/visuels/Goa.svelte';
  import Console from '$lib/deck/visuels/Console.svelte';
  import M11Liste from '$lib/deck/visuels/M11Liste.svelte';
  import M11Consignes from '$lib/deck/visuels/M11Consignes.svelte';
  import M13Quatre from '$lib/deck/visuels/M13Quatre.svelte';
  import M13Marionnettes from '$lib/deck/visuels/M13Marionnettes.svelte';
  import M13Aiguille from '$lib/deck/visuels/M13Aiguille.svelte';
  import M13Sens from '$lib/deck/visuels/M13Sens.svelte';
  import M13Tamis from '$lib/deck/visuels/M13Tamis.svelte';
  import M13Revue from '$lib/deck/visuels/M13Revue.svelte';
  import M13Choix from '$lib/deck/visuels/M13Choix.svelte';
  import M13Flou from '$lib/deck/visuels/M13Flou.svelte';
  import M13Items from '$lib/deck/visuels/M13Items.svelte';
  import M13Fuite from '$lib/deck/visuels/M13Fuite.svelte';
  import M13Engrenages from '$lib/deck/visuels/M13Engrenages.svelte';
  import M13Vagues from '$lib/deck/visuels/M13Vagues.svelte';
  import M13Quiz from '$lib/deck/visuels/M13Quiz.svelte';
  import { SIMS } from '$lib/data/seance13.js';
  import { GOA13 } from '$lib/data/seance13-goa.js';
  import { DIGEST } from '$lib/data/seance5.js';
  import { DEVOIRS, EVALUATIONS } from '$lib/data/cours.js';

  const TOTAL = 45;
  // Les consoles viennent de R telles quelles (seance13.js); seules les notes sont d'ici.
  const avec = (cle, notes = [], de = 0, a = undefined) => SIMS[cle].map((l, i) => ({ ...l, note: notes[i] || '' })).slice(de, a);
  const dc = DEVOIRS.find((d) => d.seance === 13);
  const ex3 = EVALUATIONS.find((v) => v.id === 'examen3');
  const tf = EVALUATIONS.find((v) => v.id === 'final');
  const jour = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('fr-CA', { weekday: 'long', day: 'numeric', month: 'long' });
  const D = 'POL-2000 · séance 13 · jeu 3 déc';
  const SIMULE = 'Données simulées';

  const QUIZ = [
    { s: 'Les pays où l’on mange le plus de chocolat comptent plus de prix Nobel par habitant.', r: 'omise',
      p: 'La richesse d’un pays agit sur les deux : on y mange plus de chocolat, et on y finance plus de recherche.' },
    { s: 'Les personnes qui suivent beaucoup les nouvelles s’intéressent plus à la politique.', r: 'simultaneite',
      p: 'Les nouvelles nourrissent l’intérêt, et l’intérêt pousse à suivre les nouvelles.' },
    { s: 'Un parti met un sondage sur son site : « Appuyez‑vous notre chef ? » Presque tout le monde répond oui.', r: 'selection',
      p: 'Les personnes qui visitent le site d’un parti et prennent le temps de répondre ne ressemblent pas à l’électorat.' },
    { s: 'On mesure le cynisme politique (X) avec une seule question. Son effet sur la participation paraît faible.', r: 'mesure',
      p: 'Une erreur dans X tire l’estimé vers zéro. Une échelle de plusieurs questions ferait mieux.' },
    { s: 'On lit dix articles publiés sur un programme d’aide aux devoirs. Les dix trouvent un effet.', r: 'selection',
      p: 'Les études sans effet sont moins souvent publiées. On ne voit que celles qui ont passé la porte de la revue.' }
  ];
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

    <Slide bandeau="Aujourd’hui" droite={D}>
      <h2 class="e">Quatre biais qui faussent une régression</h2>
      <M13Quatre />
    </Slide>

    <Slide bandeau="Rappel" droite={D}>
      <h2 class="e">Les deux règles de la séance 11</h2>
      <M11Liste tout items={[
        { t: 'Ne jamais contrôler une variable sur laquelle X a un effet' },
        { t: 'Contrôler les variables qui ont un effet sur X et sur Y', g: 'Aujourd’hui : ce qui arrive quand on ne peut pas.' }
      ]} />
    </Slide>

    <!-- ================= 1. VARIABLE OMISE ================= -->

    <Slide fond="encre" bandeau="Variable omise" droite={D}>
      <h1 class="e">1. Le biais de variable omise</h1>
      <hr class="filet" />
      <p class="lead e">Une variable agit sur X et sur Y, et le modèle l’ignore. Arel-Bundock (2021), chapitre 8.</p>
    </Slide>

    <Slide bandeau="Variable omise" droite={D}>
      <h2 class="e">Plus de pompiers, plus de dommages&#8239;?</h2>
      <M13Marionnettes />
    </Slide>

    <Slide bandeau="Variable omise" droite={D}>
      <h2 class="e">Les livres à la maison et la performance scolaire</h2>
      <Goa graphe={GOA13.livres} taille={1.15} legende="Schéma, aucune donnée · Arel-Bundock (2021, p. 148-149)" temps={[
        { voir: ['livres', 'performance'], aretes: [0], verdict: false, note: 'Les livres améliorent-ils la performance ?' },
        { verdict: false, note: 'L’éducation des parents agit sur les deux' },
        { chemin: ['livres', 'educ_parents', 'performance'] },
        { chemin: ['livres', 'educ_parents', 'performance'], controles: ['educ_parents'] }
      ]} />
    </Slide>

    <Slide bandeau="Variable omise · dans R" droite={D}>
      <h2 class="e">Le vrai effet des livres&#8239;: 0,5</h2>
      <div class="visuel sim">
        <Goa graphe={GOA13.livres} taille={0.8} temps={[{ coefs: true }]} legende={SIMULE} />
        <Console lignes={avec('omise', ['on écrit le vrai effet : 0,5', 'sans contrôle : 1,50, trop haut', 'avec l’éducation des parents : 0,50, juste'])} />
      </div>
    </Slide>

    <Slide bandeau="Variable omise" droite={D}>
      <h2 class="e">Plus de données ne corrige pas un biais</h2>
      <M13Aiguille />
    </Slide>

    <Slide bandeau="Variable omise" droite={D}>
      <h2 class="e">Le sens du biais</h2>
      <M13Sens />
    </Slide>

    <!-- ================= 2. SÉLECTION ================= -->

    <Slide fond="encre" bandeau="Sélection" droite={D}>
      <h1 class="e">2. Le biais de sélection</h1>
      <hr class="filet" />
      <p class="lead e">Des cas manquent, pour une raison liée à X ou à Y. Arel-Bundock (2021), chapitre 9.</p>
    </Slide>

    <Slide bandeau="Sélection sur Y" droite={D}>
      <h2 class="e">Ne garder que les cas où Y est élevé</h2>
      <M13Tamis />
    </Slide>

    <Slide bandeau="Sélection · dans R" droite={D}>
      <h2 class="e">Dans R&#8239;: subset</h2>
      <div class="console-seule">
        <Console lignes={avec('selection', ['vrai effet : 0,8', 'tous les cas : 0,80', 'seulement Y > 0 : 0,39, faux'], 0, 3)} />
      </div>
    </Slide>

    <Slide bandeau="Sélection · publication" droite={D}>
      <h2 class="e">Le biais de publication</h2>
      <M13Revue />
    </Slide>

    <Slide bandeau="Sélection · publication" droite={D}>
      <h2 class="e">Garder les publiés, c’est contrôler la publication</h2>
      <div class="visuel sim">
        <Goa graphe={GOA13.publication} taille={0.85} legende={SIMULE} temps={[{ chemin: ['rigueur', 'publie', 'interet'], controles: ['publie'] }]} />
        <Console lignes={avec('publication', ['', '14 % des articles sont publiés', 'tous les articles : 0,00', 'les articles publiés : −0,67'])} />
      </div>
    </Slide>

    <Slide bandeau="Sélection dans le traitement" droite={D}>
      <h2 class="e">Qui va à l’université&#8239;?</h2>
      <M13Choix />
    </Slide>

    <Slide bandeau="Sélection · dans R" droite={D}>
      <h2 class="e">Dans R&#8239;: sans l’aptitude</h2>
      <div class="console-seule">
        <Console lignes={avec('traitement', ['le vrai effet de l’université : 5', 'sans l’aptitude : 14,0, trop haut'], 0, 2)} />
      </div>
    </Slide>

    <Slide bandeau="Sélection · dans R" droite={D}>
      <h2 class="e">Dans R&#8239;: avec l’aptitude</h2>
      <div class="console-seule">
        <Console lignes={avec('traitement', ['', '', 'avec l’aptitude : 5,0, juste'], 2)} />
      </div>
      <p class="source">Les mêmes données que la diapo précédente. Si on mesure l’aptitude, on la contrôle&#8239;: c’est la règle 2. Dans un sondage, on ne la mesure presque jamais.</p>
    </Slide>

    <Slide bandeau="Sélection" droite={D}>
      <h2 class="e">Vous l’avez déjà vu</h2>
      <div class="deja">
        <div class="tuile">
          <span class="poids">Séance 5</span>
          <strong>Le <em>Literary Digest</em>, 1936</strong>
          <span>{(DIGEST.retournes / 1e6).toLocaleString('fr-CA')} millions de réponses, Landon prévu à {DIGEST.prevision.Landon}&#8239;%. Roosevelt gagne avec {DIGEST.resultat.Roosevelt}&#8239;%.</span>
        </div>
        <div class="tuile">
          <span class="poids">Séance 11</span>
          <strong>L’étude des cégeps</strong>
          <span>Six cégeps choisis selon l’intérêt de leur direction, et des élèves volontaires.</span>
        </div>
      </div>
    </Slide>

    <Slide fond="encre" bandeau="Pause" droite={D}>
      <h1 class="e">Pause</h1>
      <hr class="filet" />
      <p class="lead e">Ensuite&#8239;: la mesure, la simultanéité, puis votre travail final.</p>
    </Slide>

    <!-- ================= 3. MESURE ================= -->

    <Slide fond="encre" bandeau="Mesure" droite={D}>
      <h1 class="e">3. Le biais de mesure</h1>
      <hr class="filet" />
      <p class="lead e">On mesure X ou Y avec des erreurs. Arel-Bundock (2021), chapitre 10.</p>
    </Slide>

    <Slide bandeau="Mesure" droite={D}>
      <h2 class="e">Une erreur de mesure déplace chaque point</h2>
      <M13Flou />
    </Slide>

    <Slide bandeau="Mesure · dans R" droite={D}>
      <h2 class="e">Dans R&#8239;: une erreur dans X</h2>
      <div class="console-seule">
        <Console lignes={avec('mesure', ['vrai effet : 1', 'X et Y justes : 1,00', 'X mesuré avec une erreur : 0,50, trop près de zéro'], 0, 3)} />
      </div>
    </Slide>

    <Slide bandeau="Mesure · dans R" droite={D}>
      <h2 class="e">Dans R&#8239;: une erreur dans Y</h2>
      <div class="console-seule">
        <Console lignes={avec('mesure', ['', '', '', 'Std. Error : l’erreur type', 'Y mesuré avec une erreur : 0,99, mais l’erreur type double'], 3)} />
      </div>
      <p class="source">Les mêmes données que la diapo précédente.</p>
    </Slide>

    <Slide bandeau="Mesure · séance 9" droite={D}>
      <h2 class="e">Pourquoi la séance 9 posait plusieurs questions</h2>
      <M13Items />
    </Slide>

    <Slide bandeau="Mesure · dans R" droite={D}>
      <h2 class="e">Dans R&#8239;: une seule question</h2>
      <div class="console-seule">
        <Console lignes={avec('items', ['chaque question = le concept + une erreur', 'une question : 0,50'], 0, 2)} />
      </div>
    </Slide>

    <Slide bandeau="Mesure · dans R" droite={D}>
      <h2 class="e">Dans R&#8239;: une échelle de quatre questions</h2>
      <div class="console-seule">
        <Console lignes={avec('items', ['', '', 'la moyenne de quatre : 0,80'], 2)} />
      </div>
      <p class="source">Les mêmes données que la diapo précédente.</p>
    </Slide>

    <Slide bandeau="Mesure · un contrôle" droite={D}>
      <h2 class="e">Un contrôle mal mesuré laisse passer une partie du biais</h2>
      <M13Fuite />
    </Slide>

    <Slide bandeau="Mesure · dans R" droite={D}>
      <h2 class="e">Dans R&#8239;: sans contrôle</h2>
      <div class="visuel sim">
        <Goa graphe={GOA13.controle} taille={0.8} temps={[{ coefs: true }]} legende={SIMULE} />
        <Console lignes={avec('controle', ['vrai effet de X : 1', 'sans contrôle : 1,50, trop haut'], 0, 2)} />
      </div>
    </Slide>

    <Slide bandeau="Mesure · dans R" droite={D}>
      <h2 class="e">Dans R&#8239;: Z, puis Z mesuré avec une erreur</h2>
      <div class="visuel sim">
        <Goa graphe={GOA13.controle} taille={0.8} temps={[{ coefs: true, controles: ['Z'] }]} legende={SIMULE} />
        <Console lignes={avec('controle', ['', '', 'avec Z : 1,00, juste', 'avec Z mesuré : 1,34, encore trop haut'], 2)} />
      </div>
    </Slide>

    <!-- ================= 4. SIMULTANÉITÉ ================= -->

    <Slide fond="encre" bandeau="Simultanéité" droite={D}>
      <h1 class="e">4. Le biais de simultanéité</h1>
      <hr class="filet" />
      <p class="lead e">X agit sur Y, et Y agit sur X. Arel-Bundock (2021), chapitre 11.</p>
    </Slide>

    <Slide bandeau="Simultanéité" droite={D}>
      <h2 class="e">Laquelle fait tourner l’autre&#8239;?</h2>
      <M13Engrenages />
    </Slide>

    <Slide bandeau="Simultanéité · la CES" droite={D}>
      <h2 class="e">Mesurer X avant Y</h2>
      <M13Vagues />
    </Slide>

    <!-- ================= 5. PRATIQUE ================= -->

    <Slide fond="encre" bandeau="Quel biais" droite={D}>
      <h1 class="e">Quel biais&#8239;?</h1>
      <hr class="filet" />
      <p class="lead e">Cinq situations. Répondez avant le clic.</p>
    </Slide>

    {#each QUIZ as q, i (i)}
      <Slide bandeau="Quel biais · {i + 1} de {QUIZ.length}" droite={D}>
        <M13Quiz situation={q.s} reponse={q.r} raison={q.p} />
      </Slide>
    {/each}

    <!-- ================= 6. VOTRE TRAVAIL FINAL ================= -->

    <Slide fond="encre" bandeau="Travail final" droite={D}>
      <h1 class="e">Votre travail final</h1>
      <hr class="filet" />
      <p class="lead e">Le point 8 des consignes&#8239;: des limites.</p>
    </Slide>

    <Slide bandeau="Travail final" droite={D}>
      <M11Consignes doc="tpfinal" />
    </Slide>

    <Slide bandeau="Travail final · des limites" droite={D}>
      <h2 class="e">Quatre questions à poser à votre GOA</h2>
      <div class="serre"><M11Liste items={[
        { t: 'Quelle variable de mon GOA manque dans la CES ?', g: 'Dans quel sens fausse-t-elle mon estimé ? Regardez les signes de ses deux flèches.' },
        { t: 'Qui manque dans mes données ?', g: 'Un sondage en ligne, des personnes qui acceptent de répondre, des valeurs manquantes.' },
        { t: 'Mes variables mesurent-elles bien mes concepts ?', g: 'Une seule question, ou une échelle ?' },
        { t: 'Y pourrait-il agir sur X ?', g: 'Si oui, la CES permet-elle de mesurer X avant Y ?' }
      ]} /></div>
    </Slide>

    <Slide bandeau="Bilan" droite={D}>
      <h2 class="e">Les quatre biais</h2>
      <M13Quatre bilan />
    </Slide>

    <!-- ================= CLÔTURE ================= -->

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
          <strong>Lecture</strong>
          <span>Arel-Bundock (2021), chapitre 12, «&#8239;Expériences aléatoires&#8239;». La séance 14.</span>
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
.sim { width: 100%; display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 2em; align-items: center; margin-top: 0.4em; }
.console-seule { width: 100%; max-width: 52em; margin: 0.6em auto 0; }
.serre { font-size: 0.82em; width: 100%; }

.deja { width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 2em; max-width: 56em; margin: 1.6em auto 0; }
.avant { width: 100%; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.2em; margin: 1.2em auto 0; }
.tuile .poids { font-size: 2.2em; font-weight: 700; line-height: 1; color: var(--dk-accent); }
.deja .tuile .poids { font-size: 1.1em; letter-spacing: 0.06em; text-transform: uppercase; }
.tuile { border: 3px solid var(--dk-encre); padding: 1.2em 1.3em; display: flex; flex-direction: column; gap: 0.5em; color: inherit; text-decoration: none; }
.tuile.rouge-b { border-color: var(--dk-accent); }
.tuile img { height: 2.4em; width: auto; align-self: flex-start; }
.tuile strong { font-size: 1.3em; }
.tuile span { font-size: 0.9em; color: var(--dk-gris); }
</style>
