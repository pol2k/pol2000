<script>
  /**
   * POL-2000 — Séance 13 · Le problème fondamental, et comment le contourner
   * Jeudi 3 décembre 2026, 15h30–18h20. Le dernier cours qui enseigne du
   * nouveau : le 10 décembre, révision, puis l'examen 3.
   *
   * Doctrine : moins de texte, plus de figure. Une idée par diapo; on reste
   * en surface (l'idée, un dessin, un exemple du livre, ce qu'il faut croire).
   *
   * Le fil. 1. Le problème fondamental (Arel-Bundock 2021, ch. 7) : Marie
   * (séance 11), puis six personnes fictives dont on voit d'abord les deux
   * mondes, puis un seul; comparer deux groupes quand chacun choisit donne 5
   * au lieu de 2. 2. L'expérience aléatoire (ch. 12) : la pièce, les 20
   * tirages possibles, la même chose dans R, 1 000 tirages, Bertrand et
   * Mullainathan (déjà vus à la séance 5). Pause. 3. Quand on ne peut pas
   * tirer au sort (ch. 13 et 15) : expérience naturelle (Bhavnani 2009),
   * discontinuité (Fisman, Schulz et Vig 2014, illustration fictive), effets
   * fixes (Sevi, Arel-Bundock et Blais 2019), doubles différences (la CES
   * 2025 de la séance 8). Puis le tableau récapitulatif, l'échelle de
   * crédibilité, les quatre biais déjà vus, et le travail final.
   * Les variables instrumentales sont volontairement laissées de côté.
   *
   * Les chiffres calculés viennent de src/lib/data/seance13c.js
   * (outils/seance13c_data.R). Les chiffres des études publiées sont cités
   * avec leur page, jamais présentés comme une sortie de R.
   */
  import { base } from '$app/paths';
  import Deck from '$lib/deck/Deck.svelte';
  import Slide from '$lib/deck/Slide.svelte';
  import Session from '$lib/deck/visuels/Session.svelte';
  import Console from '$lib/deck/visuels/Console.svelte';
  import M11Liste from '$lib/deck/visuels/M11Liste.svelte';
  import M11Carrefour from '$lib/deck/visuels/M11Carrefour.svelte';
  import M13Quatre from '$lib/deck/visuels/M13Quatre.svelte';
  import C13Mondes from '$lib/deck/visuels/C13Mondes.svelte';
  import C13Vingt from '$lib/deck/visuels/C13Vingt.svelte';
  import C13Mille from '$lib/deck/visuels/C13Mille.svelte';
  import C13Cv from '$lib/deck/visuels/C13Cv.svelte';
  import C13Loterie from '$lib/deck/visuels/C13Loterie.svelte';
  import C13Seuil from '$lib/deck/visuels/C13Seuil.svelte';
  import C13Fixes from '$lib/deck/visuels/C13Fixes.svelte';
  import C13DoubleDiff from '$lib/deck/visuels/C13DoubleDiff.svelte';
  import C13Recap from '$lib/deck/visuels/C13Recap.svelte';
  import C13Echelle from '$lib/deck/visuels/C13Echelle.svelte';
  import { R13 } from '$lib/data/seance13c.js';
  import { DEVOIRS, EVALUATIONS } from '$lib/data/cours.js';

  const TOTAL = 32;
  const avec = (cle, notes = []) => R13[cle].map((l, i) => ({ ...l, note: notes[i] || '' }));
  const dc = DEVOIRS.find((d) => d.seance === 13);
  const ex3 = EVALUATIONS.find((v) => v.id === 'examen3');
  const tf = EVALUATIONS.find((v) => v.id === 'final');
  const jour = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('fr-CA', { weekday: 'long', day: 'numeric', month: 'long' });
  const D = 'POL-2000 · séance 13 · jeu 3 déc';
</script>

<svelte:head>
  <title>POL-2000 · Séance 13 · Le problème fondamental, et comment le contourner</title>
</svelte:head>

<Deck total={TOTAL} logo="{base}/img/ulaval-logo.png">
  {#snippet children()}

    <!-- ================= OUVERTURE ================= -->

    <Slide fond="encre" bandeau="Laurence-Olivier M. Foisy" droite={D}>
      <div class="titre">
        <p class="surtitre e">POL-2000 · Méthodologie quantitative</p>
        <h1 class="e">Le problème fondamental, et comment le contourner</h1>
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
      <h2 class="e">Aujourd’hui</h2>
      <M11Liste tout items={[
        { t: 'Le problème fondamental de l’inférence causale', g: 'Arel-Bundock (2021), chapitre 7.' },
        { t: 'L’expérience aléatoire', g: 'Chapitre 12.' },
        { t: 'Quand on ne peut pas tirer au sort', g: 'Chapitres 13 et 15.' }
      ]} />
    </Slide>

    <!-- ================= 1. LE PROBLÈME FONDAMENTAL ================= -->

    <Slide fond="encre" bandeau="Le problème fondamental" droite={D}>
      <h1 class="e">1. Le problème fondamental</h1>
      <hr class="filet" />
      <p class="lead e">Arel-Bundock (2021), chapitre 7.</p>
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
        { t: 'L’effet d’une thérapie sur une patiente', g: 'On ne verra jamais la même patiente, au même moment, sans la thérapie.' }
      ]} />
      <p class="source e">Exemples d’Arel-Bundock (2021), p. 139-140.</p>
    </Slide>

    <Slide bandeau="Le vocabulaire" droite={D}>
      <h2 class="e">Les mots du livre</h2>
      <div class="serre"><M11Liste items={[
        { t: 'Les résultats potentiels', g: 'Ce qui arriverait dans chaque monde : sans l’université, avec l’université.' },
        { t: 'L’effet de traitement individuel', g: 'La différence entre les deux mondes d’une personne. Impossible à observer.' },
        { t: 'L’effet de traitement moyen', g: 'La même différence, en moyenne, dans un groupe. On peut l’estimer.' },
        { t: 'Le groupe de traitement et le groupe de contrôle', g: 'Celles et ceux qui reçoivent le traitement, et les autres.' }
      ]} /></div>
    </Slide>

    <Slide bandeau="Comparer deux groupes" droite={D}>
      <h2 class="e">Comparer deux groupes, quand chacun choisit</h2>
      <C13Mondes mode="choix" />
    </Slide>

    <!-- ================= 2. L'EXPÉRIENCE ALÉATOIRE ================= -->

    <Slide fond="encre" bandeau="L’expérience aléatoire" droite={D}>
      <h1 class="e">2. L’expérience aléatoire</h1>
      <hr class="filet" />
      <p class="lead e">Arel-Bundock (2021), chapitre 12.</p>
    </Slide>

    <Slide bandeau="L’expérience aléatoire" droite={D}>
      <h2 class="e">À pile ou face</h2>
      <C13Mondes mode="piece" />
    </Slide>

    <Slide bandeau="L’expérience aléatoire" droite={D}>
      <h2 class="e">Toutes les façons de tirer à pile ou face</h2>
      <C13Vingt />
    </Slide>

    <Slide bandeau="Dans R" droite={D}>
      <h2 class="e">Dans R&#8239;: les deux mondes</h2>
      <div class="console-seule"><Console lignes={avec('deux_mondes', [
        'Dans une simulation, on fabrique les deux mondes nous-mêmes.',
        'L’effet de l’université : 2 points, pour tout le monde.'
      ])} /></div>
    </Slide>

    <Slide bandeau="Dans R" droite={D}>
      <h2 class="e">Dans R&#8239;: chacun choisit</h2>
      <div class="console-seule"><Console lignes={avec('choix', [
        'Les personnes déjà intéressées vont à l’université.',
        'Plus de 5 : bien loin du vrai effet.'
      ])} /></div>
    </Slide>

    <Slide bandeau="Dans R" droite={D}>
      <h2 class="e">Dans R&#8239;: à pile ou face</h2>
      <div class="console-seule"><Console lignes={avec('hasard', [
        'Cette fois, une pièce décide pour chaque personne.',
        'Presque 2.'
      ])} /></div>
    </Slide>

    <Slide bandeau="L’expérience aléatoire" droite={D}>
      <h2 class="e">Plus de monde, moins d’écart</h2>
      <C13Mille />
    </Slide>

    <Slide bandeau="Une vraie expérience" droite={D}>
      <h2 class="e">Des CV identiques, sauf le nom</h2>
      <C13Cv />
    </Slide>

    <Slide bandeau="L’expérience aléatoire" droite={D}>
      <h2 class="e">Pourquoi ne pas tout tirer au sort&#8239;?</h2>
      <M11Liste items={[
        { t: 'Certaines causes ne se tirent pas au sort', g: 'Le sexe, l’âge, le pays de naissance.' },
        { t: 'D’autres ne doivent pas l’être', g: 'On n’impose pas une guerre ni un décrochage scolaire.' },
        { t: 'Le passé ne se refait pas', g: 'On ne recommencera pas l’élection de 2025.' },
        { t: 'Une expérience n’est pas toujours la vraie vie', g: 'Ce qui marche dans un sondage marche-t-il ailleurs ?' }
      ]} />
    </Slide>

    <Slide fond="encre" bandeau="Pause" droite={D}>
      <h1 class="e">Pause</h1>
      <hr class="filet" />
      <p class="lead e">Ensuite&#8239;: quand on ne peut pas tirer au sort.</p>
    </Slide>

    <!-- ================= 3. QUAND ON NE PEUT PAS TIRER AU SORT ================= -->

    <Slide fond="encre" bandeau="Sans tirage au sort" droite={D}>
      <h1 class="e">3. Quand on ne peut pas tirer au sort</h1>
      <hr class="filet" />
      <p class="lead e">Trouver des groupes qui se ressemblent quand même. Arel-Bundock (2021), chapitres 13 et 15.</p>
    </Slide>

    <Slide bandeau="Sans tirage au sort" droite={D}>
      <h2 class="e">Quatre façons de s’approcher d’une expérience</h2>
      <M11Liste items={[
        { t: 'L’expérience naturelle', g: 'Le hasard l’a fait pour nous.' },
        { t: 'La discontinuité', g: 'Juste au-dessus d’un seuil, contre juste en dessous.' },
        { t: 'Les effets fixes', g: 'Comparer chacun avec lui-même.' },
        { t: 'Les doubles différences', g: 'Avant, après, avec un groupe de comparaison.' }
      ]} />
    </Slide>

    <Slide bandeau="Expérience naturelle" droite={D}>
      <h2 class="e">Une expérience naturelle&#8239;: des sièges tirés au sort</h2>
      <C13Loterie />
    </Slide>

    <Slide bandeau="Discontinuité" droite={D}>
      <h2 class="e">La discontinuité&#8239;: gagner de justesse</h2>
      <C13Seuil />
    </Slide>

    <Slide bandeau="Effets fixes" droite={D}>
      <h2 class="e">Les effets fixes&#8239;: comparer chacun avec lui-même</h2>
      <C13Fixes />
    </Slide>

    <Slide bandeau="Doubles différences" droite={D}>
      <h2 class="e">Les doubles différences&#8239;: gagner rend-il plus satisfait&#8239;?</h2>
      <C13DoubleDiff />
    </Slide>

    <Slide bandeau="Bilan" droite={D}>
      <h2 class="e">Cinq méthodes, une même idée</h2>
      <C13Recap />
    </Slide>

    <Slide bandeau="Bilan" droite={D}>
      <h2 class="e">Toutes les preuves ne se valent pas</h2>
      <C13Echelle ici />
    </Slide>

    <Slide bandeau="Bilan · les biais" droite={D}>
      <h2 class="e">Les quatre biais, vus pendant la session</h2>
      <M13Quatre bilan />
    </Slide>

    <!-- ================= CLÔTURE ================= -->

    <Slide bandeau="Travail final · des limites" droite={D}>
      <h2 class="e">Quatre questions à poser à votre GOA</h2>
      <div class="serre"><M11Liste items={[
        { t: 'Quelle variable de mon GOA manque dans la CES ?', g: 'Dans quel sens fausse-t-elle mon estimé ? Regardez les signes de ses deux flèches.' },
        { t: 'Qui manque dans mes données ?', g: 'Un sondage en ligne, des personnes qui acceptent de répondre, des valeurs manquantes.' },
        { t: 'Mes variables mesurent-elles bien mes concepts ?', g: 'Une seule question, ou une échelle ?' },
        { t: 'Y pourrait-il agir sur X ?', g: 'Si oui, la CES permet-elle de mesurer X avant Y ?' }
      ]} /></div>
    </Slide>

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
          <span>Arel-Bundock (2021), chapitres 7, 12, 13 et 15.</span>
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
.console-seule { width: 100%; max-width: 52em; margin: 0.6em auto 0; }
.serre { font-size: 0.82em; width: 100%; }

.avant { width: 100%; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.2em; margin: 1.2em auto 0; }
.tuile .poids { font-size: 2.2em; font-weight: 700; line-height: 1; color: var(--dk-accent); }
.tuile { border: 3px solid var(--dk-encre); padding: 1.2em 1.3em; display: flex; flex-direction: column; gap: 0.5em; color: inherit; text-decoration: none; }
.tuile.rouge-b { border-color: var(--dk-accent); }
.tuile img { height: 2.4em; width: auto; align-self: flex-start; }
.tuile strong { font-size: 1.3em; }
.tuile span { font-size: 0.9em; color: var(--dk-gris); }
</style>
