# POL-2000 — Méthodologie quantitative — plan de cours (référence)

> **Source of truth for course content.**
>
> The **current offering is Automne 2026**, and the authoritative,
> student-facing document is **`syllabus/plan-de-cours-A26.md`** (rendered
> for students at `pol2000.com/syllabus/`). Read that first.
>
> This file is the agent-facing summary. `reference/POL-2000_H24_18043.pdf`
> is the previous (Hiver 2024) offering by a different instructor, kept
> because the course description, objectives and three-part content
> structure are institutionally fixed and carry over. Its dates, staff and
> delivery format are stale — A26 is taught **in person**, H24 was remote.
>
> When the site and this file disagree about the course, this file wins.
> When this file and `syllabus/plan-de-cours-A26.md` disagree, the syllabus
> wins. See `AGENTS.md`.

## Current offering — Automne 2026

- **Session**: 31 August – 11 December 2026
- **Meetings**: Thursdays 15h30–18h20, **in person**
- **Instructor**: Laurence-Olivier M. Foisy — mail@mfoisy.com
- **14 teaching Thursdays**, none lost to a statutory holiday
- **Reading week**: 26–30 October 2026 (no class Thursday 29 October)
- **NRC / groupe**: 87892 (confirmed from the Brio course site)
- **Local**: Pavillon Charles-De Koninck, DKN-3159 (confirmed from Brio)
- Still unconfirmed: teaching assistants, monPortail site link

### A26 calendar

| # | Date | Topic |
|---|---|---|
| 1 | Thu 3 Sep 2026 | Introduction et les éléments fondamentaux de la recherche |
| 2 | Thu 10 Sep 2026 | Introduction à R et à Positron |
| 3 | Thu 17 Sep 2026 | Les statistiques descriptives et la visualisation des données |
| 4 | Thu 24 Sep 2026 | Préparer ses données avec R |
| 5 | Thu 1 Oct 2026 | L'inférence statistique |
| 6 | Thu 8 Oct 2026 | Rencontres individuelles (whole week, no lecture; for the travail de mi-session) |
| 7 | Thu 15 Oct 2026 | La régression linéaire simple |
| 8 | Thu 22 Oct 2026 | La régression linéaire multiple |
| — | Thu 29 Oct 2026 | Reading week — no class |
| 9 | Thu 5 Nov 2026 | Les variables latentes |
| 10 | Thu 12 Nov 2026 | Le problème fondamental de l'inférence causale (1 h 35), break, then Examen 2 (17h20–18h20) |
| 11 | Thu 19 Nov 2026 | Les graphes orientés acycliques (GOA) |
| 12 | Thu 26 Nov 2026 | Rencontres individuelles (whole week, no lecture; examen 2 debrief and the travail final) |
| 13 | Thu 3 Dec 2026 | Les biais: omitted variable, selection (incl. publication bias), measurement, simultaneity, a « Quel biais ? » exercise, then the final-paper workshop. Experiments (fundamental problem, Gerber-Green-Larimer 2008, power) kept at the end, only if time allows. Changed 2 Dec 2026 evening at the instructor's request. |
| 14 | Thu 10 Dec 2026 | No class: Examen 3 only, in class, 15h30–16h30 (moved from 17h20 on 2 Dec 2026, instructor's decision) |

### A26 evaluation dates

| Evaluation | Date | Weight |
|---|---|---|
| Examen 1 — R (take-home) | 24 Sep → Sun 4 Oct 2026, 23h59 | 15 % |
| Examen 2 — Stats descriptives (in class) | Thu 12 Nov 2026, 17h20–18h20 | 15 % |
| Travail de mi-session | Wed 28 Oct 2026, 23h59 | 20 % |
| Datacamp (1re partie) | Sun 25 Oct 2026, 23h59 | 5 % |
| Examen 3 — Régressions (in class) | Thu 10 Dec 2026, 15h30–16h30 | 15 % |
| Travail final | Fri 18 Dec 2026, 23h59 | 25 % |
| Datacamp (1re + 2e partie) | Fri 18 Dec 2026, 23h59 | 5 % |

Weights and Datacamp are unchanged from H24. What changed: delivery is in
person, Examens 2 and 3 are written during class instead of at a booked exam
centre, **R moves from
séance 4 to séance 2** (with a second data-preparation session at séance 4),
the fundamentals of research merge into séance 1, séance 3 adds visualisation,
séance 9 was planned as the end-to-end pipeline done by hand and then by an AI agent (changed 4 Nov 2026, see below),
**the textbook is now a non-mandatory reference**, and the plan de cours carries
an explicit generative-AI policy (allowed for R code with disclosure; not for
interpretation or writing; per-evaluation rules). Decided 2 Sept 2026 with the
instructor; rationale in the session transcript, not in the repo.

Decided 2 Sept 2026 (evening): Examens 2 and 3 are on paper and open book
(personal notes allowed, no devices) — deliberately, because of LLMs; the
2-point install bonus is dropped (untrackable at 100 students). Open question
for the instructor: whether Examen 1 (take-home, on R) should also move to
paper in class.

Decided 3 Sept 2026 (calendar v3): **two** individual-meeting weeks, whole
weeks with no lecture (8 Oct for the travail de mi-session, 26 Nov for the
examen 2 debrief and the travail final). In-class exam weeks run **content
first (15h30–17h05), a 15-minute break, then the 1-hour exam (17h20–18h20)** (Examen 3 was later changed to no lecture and the exam at 15h30–16h30, on 2 Dec 2026),
so nobody leaves at the break and no lecture is taught to a room that just
wrote an exam. Examen 2 therefore moves to 12 Nov, after the PFIC lecture
(the most conceptual session, fine at 1 h 35); régression simple/multiple sit
on 15/22 Oct at full length; the AI session is séance 9 (5 Nov); no
"atelier de mi-session" anywhere. Also decided: no em dashes in any
student-facing text (Brio, plan de cours, slides).

Decided 4 Nov 2026 (séance 9 deck, pol-83j): séance 8 had already run the
whole pipeline by hand (Blais et Gélineau in 2025), so repeating it would be
a replay, and the instructor judged a full AI-agent demo too early: students
would use it to bypass the coding they are still learning for the travail
final. Séance 9 therefore becomes **« Les variables latentes »**: measurement of a latent concept on the CES 2025
confidence-in-institutions battery (ten items, post-election wave; the
populism battery was tried first and dropped by the instructor), following the arc of FAS1001 cours 5 (latent variable,
scale, fidélité/validité, the history-exam analogy, alpha / first eigenvalue
/ loadings with `sondr::topdown_fa()`), then eight slides on what an LLM is,
ported from the instructor's EIOM 2026 deck « L'IA en recherche ». Agentic
workflows move to the last séance (14, 10 Dec), as a short segment before
the révision; the plan de cours AI paragraph now names séances 2, 9 and 14.

Decided 5 Nov 2026 (pol-83j follow-up): the AI part of séance 9 is a faithful replication of slides 6 to 45 of the instructor's EIOM 2026 deck « L'IA en recherche » (Qu'est-ce que l'IA ? through Confidentialité des données), with their demos, data and images copied into `deck/src/lib/deck/demos/`, `deck/src/lib/data/` and `deck/static/img/`. The earlier eight-slide summary and its R-debugging prompt examples were dropped. Only references to the EIOM week (Antoine, « plus tard cette semaine ») were removed.

Decided 5 Nov 2026 (pol-5ps): the instructor found the measurement part too dense and set its sequence. What a measure is (kept), age versus political ideology, left-right self-placement with real CES 2025 party placements by self-placed left (0-2) and right (8-10) respondents (`GAUCHE` in `seance9.js`), « Alors, on construit une échelle » (Merkley 2022), everyday scales (IDH, QI, cote R, The Economist democracy index, IPC, cote de crédit), how to know a scale is good (fiabilité is statistical, validité is theoretical, both are needed), the dartboards, then a rebuilt high-school history exam: Québec topics, twenty students ordered by their usual average, one strong and one weak student highlighted, and a hockey question unrelated to skill (matching the real CES outlier, organized religion, which is weakly related rather than reversed). The ATTITUDE tree and the « Comment procéder » chain were cut. The R practice is unchanged except that « Notre concept » and « Dix institutions » now open it.

Decided 5 Nov 2026 (pol-4em): the R practice of séance 9 uses a pro-environment scale instead of confidence in institutions. Four CES 2025 campaign items (cps25_spend_env, cps25_pos_carbon, cps25_pos_energy reversed, cps25_pos_jobs reversed; the three « pos » items are asked to block c1, one third of respondents) plus cps25_pos_trade, deliberately added as the off-topic item the analysis should catch (loading −0.09, alpha 0.63 with it, 0.75 without). The analysis uses sondr::topdown_fa(), whose plot was restyled after the c2t/research factor-analysis figures (black dots, dotted 0.3, dashed 0, alpha and first eigenvalue in a bold title) on branch topdown-fa-c2t-style of ~/Projects/sondr, not yet pushed to clessnverse/sondr.

Decided 5 Nov 2026 (pol-b59, instructor review): no environmental CES 2025 question fails once coded right (climate change is real 0.49, land and resources to Indigenous peoples 0.44, housing spending 0.33), so the free-trade item was dropped. The practice now shows the forgotten-reversal error: the four items recoded with one recipe give 0.72, 0.65, −0.61, −0.66 (alpha −0.60); reversed with 1 − x they give 0.72, 0.65, 0.61, 0.66 (alpha 0.76). Validity is shown with the scale's mean by vote intention (Bloc and Verts 0.62 … PCC 0.25, PPC 0.23). The dartboard slide was cut, the exam became twelve animated student figures, slide 9 shows one row per party. Three slides on AI's environmental footprint follow the data-centre slide, with every figure and source in `deck/src/lib/data/ia_environnement.js` (US water consumed, not withdrawn: USGS 2015, GCSAA 2024, LBNL 2023; world electricity: IEA 2025, OWID, Cambridge; Google's per-prompt figures). Data centres are never labelled as AI.

Decided 22 Sept 2026 (séance 4 deck): the « banque de données fournie » for
the travail de mi-session and the travail final is the **Canadian Election
Study 2025** (`ces::get_ces("2025")`), the same data the decks use from
séance 2 on. The séance 4 deck teaches **tidyverse syntax only**
(`mutate()`, `case_when()`, `na_if()`, `pivot_longer()`), not the base-R
bracket recodes of H24 (`df$x[df$y == 1] <- 0`): one idiom, continuous with
séances 2 and 3. This was the agent's recommendation; the instructor asked
for it but has not yet confirmed it.

Lecture-only constraint: ~100 students in a lecture hall. No lab halves. R is
taught through live projector demos students follow on their own laptops, plus
at-home material (fas1001 `introduction_r/` kit, Datacamp).

## Identification

- **Sigle** : POL-2000 — Méthodologie quantitative
- **Établissement** : Université Laval, Faculté des sciences sociales,
  Département de science politique
- **Crédits** : 3 — temps consacré 3-0-6
- **Enseignant (offre actuelle)** : Laurence-Olivier M. Foisy — mail@mfoisy.com
- **Cycle** : premier cycle (undergraduate)
- **Préalables** : POL 1000-4999 (9 crédits) ET POL 1010, ou équivalents
  (SOC 1005, SVS 1004, ANT 1002, LNG 1002, ORT 1001, GPL 1001, GPL 1009)

## Description officielle

Introduction aux méthodes de la recherche quantitative en sciences
sociales. Survol des notions de base (échantillon et population, variable
et constante, niveaux de mesure, types de données), puis les techniques
statistiques permettant de décrire une variable (analyse univariée), de
dégager les relations entre deux ou plusieurs variables (analyses bivariée
et multivariée) et de tirer des conclusions sur une population à partir
d'un échantillon (statistiques inférentielles).

**Contrainte pédagogique centrale : aucune connaissance avancée des
mathématiques n'est nécessaire.** Aucun cours de mathématique ni de
statistique au-delà du secondaire n'est prérequis. Les fondements
mathématiques ne sont pas approfondis.

## Objectifs

Au terme du cours, l'étudiant.e sera en mesure de :

1. Maîtriser les concepts et techniques propres à l'analyse statistique;
2. Utiliser les fonctions de base de R et de Positron pour le traitement de
   données;
3. Comprendre et critiquer des articles scientifiques faisant appel à des
   techniques statistiques;
4. Comprendre la logique de l'analyse causale et ses limites;
5. Concevoir et réaliser son propre projet de recherche.

## Contenu — trois thématiques

### Partie 1 — Introduction aux concepts statistiques de base

- Opérationnaliser une question de recherche de façon quantitative
- Les types de variables
- Les distributions de fréquences et de pourcentages
- Les mesures de tendance centrale
- Les mesures de variation

### Partie 2 — Régression linéaire bivariée et multiple

- La logique derrière la régression linéaire
- Interpréter des coefficients de variables continues, binaires et
  catégoriques
- Interpréter le niveau de signification statistique
- Interpréter les tableaux bivariés
- La régression et la corrélation simple avec R
- Interpréter des coefficients lorsqu'il y a plus d'une variable
  explicative
- L'analyse tabulaire multivariée

### Partie 3 — L'inférence causale

- Le problème fondamental de l'inférence causale
- Les variables de contrôle : lesquelles ajouter (ou pas) à une régression
- Les graphes orientés acycliques (GOA / DAG)
- Les biais possibles et leurs effets sur la régression linéaire

## Calendrier H24 (historique — remplacé par le calendrier A26 ci-dessus)

15 semaines. Dates ci-dessous = offre H24, conservées pour la **structure**
seulement.

| Sem. | Titre | Date H24 |
|---|---|---|
| 1 | Introduction | 17 janv. 2024 |
| 2 | Les éléments fondamentaux de la recherche | 24 janv. 2024 |
| 3 | Les statistiques descriptives | 31 janv. 2024 |
| 4 | Introduction à R | 7 févr. 2024 |
| 5 | L'inférence statistique | 14 févr. 2024 |
| 6 | Rencontres individuelles | 21 févr. 2024 |
| 7 | Régression linéaire simple | 28 févr. 2024 |
| 8 | Semaine de lecture (aucun cours) | 6 mars 2024 |
| 9 | Régression linéaire multiple | 13 mars 2024 |
| 10 | Régression linéaire avec R | 20 mars 2024 |
| 11 | Les graphes orientés acycliques (GOA) | 27 mars 2024 |
| 12 | Le problème fondamental de l'inférence causale | 3 avr. 2024 |
| 13 | Rencontres individuelles | 10 avr. 2024 |
| 14 | Les biais | 17 avr. 2024 |
| 15 | Les expériences et révision | 24 avr. 2024 |

Note : l'ordre H24 introduit R à la semaine 4, après les statistiques
descriptives à la semaine 3.

## Évaluations H24 (historique — voir les dates A26 ci-dessus)

| Regroupement | Évaluation | Pondération | Modalité |
|---|---|---|---|
| Examens (45 %) | Examen 1 — Analyser des données avec R | 15 % | À distance, boîte de dépôt, fenêtre de ~10 jours |
| | Examen 2 — Les statistiques descriptives | 15 % | En classe, 1 h, sur papier, à livre ouvert (A26: notes permises, aucun appareil) |
| | Examen 3 — Régressions simple et multiple | 15 % | En classe, 1 h, sur papier, à livre ouvert (A26: notes permises, aucun appareil) |
| Travaux (45 %) | Travail de mi-session | 20 % | Individuel, PDF |
| | Travail final | 25 % | Individuel, PDF, Positron obligatoire |
| Exercices (10 %) | Datacamp 1re partie | 5 % | Datacamp.com |
| | Datacamp 1re + 2e partie | 5 % | Datacamp.com |

### Travail de mi-session (20 %)

Version courte du travail final, à l'image d'un devis de recherche, pour
obtenir une rétroaction avant la remise finale. L'étudiant.e doit :

- Concevoir une question de recherche mettant en relation une variable
  dépendante et une variable indépendante;
- Présenter une courte revue de la littérature permettant de dériver des
  hypothèses testables;
- Formuler une ou des hypothèses (et leur hypothèse nulle);
- Présenter la base de données et les variables sélectionnées;
- Justifier la pertinence et l'originalité de la question;
- Énoncer la contribution souhaitée à la littérature;
- Conclure par une justification personnelle du choix de recherche.

### Travail final (25 %)

Projet de recherche complet sur une banque de données fournie. S'ajoute au
mi-session :

- Inclure un graphe orienté acyclique (GOA);
- Présenter des statistiques descriptives;
- Exécuter une régression linéaire et présenter le tableau de régression;
- Interpréter les résultats;
- Considérer les biais potentiels, discuter des limites, et réfléchir à
  une méthode alternative pour estimer l'effet causal d'intérêt.

## Matériel

- **Ouvrage de référence (non obligatoire)** : Arel-Bundock, Vincent. 2021. *Analyse causale et
  méthodes quantitatives : Une introduction avec R, Stata et SPSS*.
  Presses de l'Université de Montréal. Disponible gratuitement en PDF.
- **Logiciels** : R et Positron.
- **Exercices** : Datacamp (H24 — à reconfirmer, licence institutionnelle
  requise).

## Approche pédagogique

Cours magistral, échanges encouragés. Les étudiant.e.s suivent le cours sur
leur ordinateur personnel; le professeur fait régulièrement des
démonstrations avec R et Positron à suivre en direct. Chaque semaine
présente : objectifs spécifiques, lectures préalables, exercices, et les
diapositives. Un glossaire des notions clefs accompagne le cours.

## Décisions encore ouvertes

Resolved for A26: session and dates, delivery format (in person), Thursday
15h30 slot, in-class exams, Datacamp retained, textbook retained.

Still needed from the instructor: teaching
assistants, monPortail site link, and the data set imposed for the travail
final. Tracked in beads.

Decided 5 Nov 2026 (instructor, final): the R practice of séance 9 builds a left-right ideology scale instead of the environment scale. Fourteen CES 2025 items thought to be left or right (eleven post-election items covering Merkley's economic and social items, plus three bets: trade, defence spending, French threatened in Québec), coded 0 = left, 1 = right. First topdown_fa: alpha 0.78, the three bets load −0.10, 0.09, 0.04; without them, eleven items load 0.42–0.70, alpha 0.84, first eigenvalue 4.31 (second 1.35: economic and social sub-dimensions, as in Merkley 2022). Validity: party means from NPD 0.29 to PPC 0.65; correlation 0.60 with 0-10 self-placement. sondr::topdown_fa draws lollipops (thin line from 0 to each dot). The AI-environment part is two slides: water and electricity side by side, stated as facts without commentary, then the energy of an AI request beside a reel, a YouTube video, a Netflix film and AI image and video generation, on a ×10 scale, with the caveat that streaming figures include screen and network and AI figures do not.

Decided 5 Nov 2026 (pol-v6o, slide-by-slide rework): code slides moved to the annex after the conclusion (the instructor builds the scale live in class); new figures for the chain (slide 7), classic latent concepts, the named-students exam and the mean-as-scale animation; pause slide removed. The La Ligne Rouge demo became the CES 2025 most important issue (cps25_imp_iss, 300 answers, bilingual keyword dictionary in R, twelve categories classified by Claude in Claude Code and labelled as such; `deck/outils/seance9_enjeux.R`). The AI-environment figures were checked twice, independently, at primary sources (reports in `docs/verifications/`): USGS 2020 crop irrigation and thermoelectric consumption, GCSAA 2024 golf (applied water), LBNL 2024 data-centre water (66 and about 800 billion litres, 2023, still the latest), IEA data centres 485 TWh in 2025 and 945 in 2030, Hydro-Québec 184.9 TWh, Bitcoin 183 TWh annualised end 2024; aluminium and the Llama lab benchmarks were dropped; the per-use chart is linear with a zoom.
