<script>
  /**
   * POL-2000 — Séance 13 · Causalité et expériences
   * Jeudi 3 décembre 2026, 15h30–18h20. Le dernier cours qui enseigne du
   * nouveau : le 10 décembre, révision, puis l'examen 3.
   *
   * Doctrine : moins de texte, plus de figure; on reste en surface, et chaque
   * diapo se dit en une phrase.
   *
   * Le fil. 1. Le problème fondamental, lentement (Arel-Bundock 2021, ch. 7) :
   * Marie (séance 11), six personnes fictives, deux mondes puis un seul;
   * comparer deux groupes quand chacun choisit donne 5 au lieu de 2; à pile
   * ou face, 2; les 20 tirages possibles; ce que règle une régression avec
   * contrôles et ce que règle le hasard; le tout en six phrases.
   * 2. Une vraie expérience : Gerber, Green et Larimer (2008), APSR.
   * Pause. 3. La puissance statistique : 40 petites études simulées, puis
   * Arel-Bundock et al. (2025), Journal of Politics. Le ton : chacun fait ce
   * qu'il peut avec ses données, et la discipline avance en mettant les
   * études ensemble. 4. Le travail final : une association, pas une cause;
   * quatre questions pour les limites; puis un atelier (nettoyer une variable
   * à la main, en direct dans Positron).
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
  import C13Vingt from '$lib/deck/visuels/C13Vingt.svelte';
  import C13Controle from '$lib/deck/visuels/C13Controle.svelte';
  import C13Ggl from '$lib/deck/visuels/C13Ggl.svelte';
  import C13Puissance from '$lib/deck/visuels/C13Puissance.svelte';
  import { DEVOIRS, EVALUATIONS } from '$lib/data/cours.js';

  const TOTAL = 29;
  const dc = DEVOIRS.find((d) => d.seance === 13);
  const ex3 = EVALUATIONS.find((v) => v.id === 'examen3');
  const tf = EVALUATIONS.find((v) => v.id === 'final');
  const jour = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('fr-CA', { weekday: 'long', day: 'numeric', month: 'long' });
  const D = 'POL-2000 · séance 13 · jeu 3 déc';
</script>

<svelte:head>
  <title>POL-2000 · Séance 13 · Causalité et expériences</title>
</svelte:head>

<Deck total={TOTAL} logo="{base}/img/ulaval-logo.png">
  {#snippet children()}

    <!-- ================= OUVERTURE ================= -->

    <Slide fond="encre" bandeau="Laurence-Olivier M. Foisy" droite={D}>
      <div class="titre">
        <p class="surtitre e">POL-2000 · Méthodologie quantitative</p>
        <h1 class="e">Causalité et expériences</h1>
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
        { t: 'Une vraie expérience', g: 'Gerber, Green et Larimer (2008).' },
        { t: 'La puissance statistique', g: 'Arel-Bundock et al. (2025).' },
        { t: 'Votre travail final, puis un atelier', g: 'Nettoyer une variable, à la main.' }
      ]} />
    </Slide>

    <!-- ================= 1. LE PROBLÈME FONDAMENTAL ================= -->

    <Slide fond="encre" bandeau="Le problème fondamental" droite={D}>
      <h1 class="e">1. Le problème fondamental</h1>
      <hr class="filet" />
      <p class="lead e">Vu en vitesse à la séance 11. Cette fois, lentement. Arel-Bundock (2021), chapitre 7.</p>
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

    <Slide bandeau="Le hasard" droite={D}>
      <h2 class="e">À pile ou face</h2>
      <C13Mondes mode="piece" />
    </Slide>

    <Slide bandeau="Le hasard" droite={D}>
      <h2 class="e">Toutes les façons de tirer à pile ou face</h2>
      <C13Vingt />
    </Slide>

    <Slide bandeau="Contrôler ou tirer au sort" droite={D}>
      <h2 class="e">Contrôler ou tirer au sort</h2>
      <C13Controle />
    </Slide>

    <Slide bandeau="Le problème fondamental" droite={D}>
      <h2 class="e">Le problème fondamental, en six phrases</h2>
      <div class="serre6"><M11Liste items={[
        { t: 'Un effet causal, c’est la différence entre deux mondes, pour une même personne.' },
        { t: 'On ne voit jamais qu’un seul des deux mondes.' },
        { t: 'Alors on compare des groupes.' },
        { t: 'Ça marche si les groupes auraient été pareils sans le traitement.' },
        { t: 'Quand chacun choisit, ils ne le sont pas : l’écart mêle l’effet et l’avance de départ.' },
        { t: 'Le hasard rend les groupes pareils, en moyenne : l’écart devient l’effet.' }
      ]} /></div>
    </Slide>

    <!-- ================= 2. UNE VRAIE EXPÉRIENCE ================= -->

    <Slide fond="encre" bandeau="Une vraie expérience" droite={D}>
      <h1 class="e">2. Une vraie expérience</h1>
      <hr class="filet" />
      <p class="lead e">Gerber, Green et Larimer (2008), American Political Science Review.</p>
    </Slide>

    <Slide bandeau="Une vraie expérience" droite={D}>
      <h2 class="e">La pression sociale fait-elle voter&#8239;?</h2>
      <C13Ggl />
    </Slide>

    <Slide bandeau="Une vraie expérience" droite={D}>
      <h2 class="e">Pourquoi ne pas tout tirer au sort&#8239;?</h2>
      <M11Liste items={[
        { t: 'Certaines causes ne se tirent pas au sort', g: 'Le sexe, l’âge, le pays de naissance.' },
        { t: 'D’autres ne doivent pas l’être', g: 'On n’impose pas une guerre ni un décrochage scolaire.' },
        { t: 'Le passé ne se refait pas', g: 'On ne recommencera pas l’élection de 2025.' },
        { t: 'Une expérience n’est pas toujours la vraie vie', g: 'Ce qui marche au Michigan en 2006 marche-t-il au Québec aujourd’hui ?' }
      ]} />
    </Slide>

    <Slide fond="encre" bandeau="Pause" droite={D}>
      <h1 class="e">Pause</h1>
      <hr class="filet" />
      <p class="lead e">Ensuite&#8239;: la puissance statistique, puis votre travail final.</p>
    </Slide>

    <!-- ================= 3. LA PUISSANCE ================= -->

    <Slide fond="encre" bandeau="La puissance" droite={D}>
      <h1 class="e">3. La puissance statistique</h1>
      <hr class="filet" />
      <p class="lead e">Arel-Bundock, Briggs, Doucouliagos, Mendoza Aviña et Stanley (2025), Journal of Politics.</p>
    </Slide>

    <Slide bandeau="La puissance" droite={D}>
      <h2 class="e">La puissance statistique</h2>
      <div class="definition e">
        <p class="grosse">La chance qu’une étude détecte un effet qui existe vraiment.</p>
        <p class="lead">Petit effet, petit échantillon&#8239;: petite puissance.</p>
      </div>
    </Slide>

    <Slide bandeau="La puissance" droite={D}>
      <h2 class="e">Quarante petites études sur le même effet</h2>
      <C13Puissance />
    </Slide>

    <Slide bandeau="La puissance" droite={D}>
      <h2 class="e">En science politique, la plupart des études sont peu puissantes</h2>
      <div class="visuel chiffres">
        <div class="tuile"><span class="poids">16&#8239;649</span><span>tests statistiques, tirés d’environ 2&#8239;000 articles</span></div>
        <div class="tuile rouge-b"><span class="poids">10&#8239;%</span><span>la puissance d’un test typique (la médiane)</span></div>
        <div class="tuile rouge-b"><span class="poids">1 sur 10</span><span>les tests qui atteignent 80&#8239;% de puissance</span></div>
        <div class="tuile"><span class="poids">43&#8239;%</span><span>la part des tests à 80&#8239;% de puissance, selon les spécialistes de méthodologie</span></div>
      </div>
      <p class="source e">Arel-Bundock et al. (2025), Journal of Politics · version de travail : I4R Discussion Paper no 6 (2022), p. 3.</p>
    </Slide>

    <Slide bandeau="La puissance" droite={D}>
      <h2 class="e">Ce que ça veut dire</h2>
      <div class="serre"><M11Liste items={[
        { t: 'Une étude seule peut rater un vrai effet', g: 'Ce n’est pas de la paresse : les données coûtent cher, et chaque équipe fait avec ce qu’elle a.' },
        { t: 'Une étude seule qui trouve un effet l’exagère souvent', g: 'Dans leurs données, les effets publiés sont près de deux fois trop grands (médiane : 1,9).' },
        { t: 'Mises ensemble, les études s’approchent du vrai effet', g: 'C’est comme ça qu’ils ont mesuré la puissance : avec 351 méta-analyses.' },
        { t: 'Et votre travail final ?', g: 'Avec des milliers de répondants de la CES, votre puissance est bonne. Votre limite est ailleurs : la causalité.' }
      ]} /></div>
    </Slide>

    <!-- ================= 4. VOTRE TRAVAIL FINAL ================= -->

    <Slide fond="encre" bandeau="Travail final" droite={D}>
      <h1 class="e">4. Votre travail final</h1>
      <hr class="filet" />
      <p class="lead e">Votre régression montre une association, pas une cause.</p>
    </Slide>

    <Slide bandeau="Travail final" droite={D}>
      <h2 class="e">Une association, pas une cause</h2>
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
      <h2 class="e">Quatre questions à poser à votre GOA</h2>
      <div class="serre"><M11Liste items={[
        { t: 'Quelle variable de mon GOA manque dans la CES ?', g: 'Dans quel sens fausse-t-elle mon estimé ? Regardez les signes de ses deux flèches.' },
        { t: 'Qui manque dans mes données ?', g: 'Un sondage en ligne, des personnes qui acceptent de répondre, des valeurs manquantes.' },
        { t: 'Mes variables mesurent-elles bien mes concepts ?', g: 'Une seule question, ou une échelle ?' },
        { t: 'Y pourrait-il agir sur X ?', g: 'Si oui, la CES permet-elle de mesurer X avant Y ?' }
      ]} /></div>
    </Slide>

    <Slide bandeau="Atelier" droite={D}>
      <h2 class="e">Atelier&#8239;: nettoyer une variable, à la main</h2>
      <M11Liste items={[
        { t: 'Trouver la variable dans le codebook', g: 'Sa question exacte, ses codes, ses « ne sait pas ».' },
        { t: 'La regarder', g: 'table(as_factor(df_raw$...)) : combien de réponses dans chaque catégorie ?' },
        { t: 'La recoder', g: 'case_when(), de 0 à 1, comme à la séance 4.' },
        { t: 'Vérifier', g: 'table(df_clean$..., useNA = "ifany") : rien ne s’est perdu en route ?' }
      ]} />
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
          <span>Arel-Bundock (2021), chapitres 7 et 12.</span>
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
