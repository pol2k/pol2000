/**
 * Single source of truth for everything the site shows about the offering:
 * session facts, the fourteen séances, the seven evaluations, the team and
 * the outbound links. Dates and weights come from syllabus/plan-de-cours-A26.md;
 * when the two disagree, the syllabus wins and this file is wrong.
 *
 * Empty strings in LIENS are placeholders the instructor fills in later. The
 * site renders the item without a link until then.
 */

export const COURS = {
  sigle: 'POL-2000',
  titre: 'Méthodologie quantitative',
  session: 'Automne 2026',
  nrc: '87892',
  credits: 3,
  jour: 'jeudi',
  heures: '15h30 à 18h20',
  local: 'DKN-3159',
  pavillon: 'Pavillon Charles-De Koninck',
  debut: '2026-08-31',
  fin: '2026-12-11',
  lecture: { de: '2026-10-26', a: '2026-10-30' },
  site: 'https://pol2000.com',
  depot: 'https://github.com/pol2k/pol2000',
  enseignant: { nom: 'Laurence-Olivier M. Foisy', courriel: 'mail@mfoisy.com' }
};

export const LIENS = {
  r: 'https://cran.r-project.org',
  positron: 'https://positron.posit.co/download.html',
  livre: 'https://pum.umontreal.ca/catalogue/analyse_causale_et_methodes_quantitatives',
  syllabusPdf: 'syllabus/POL-2000_A26.pdf',
  datacamp: 'https://app.datacamp.com',
  // À remplir par l'enseignant.
  slack: 'https://join.slack.com/t/pol2000-a26/shared_invite/zt-48voagw8i-YppuX_W~yQEuofzMIuVlCQ',
  monportail: '',
  datacampClasse: '',
  rencontres: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3gafqpwbfqtRoTayW1p6fGuhT6M5d1znZcOEs7vYX5egNGMgtZutpZ3LP5TaroBzE8cl1lqTTV?gv=true'
};

/**
 * partie: 1 concepts de base · 2 régression · 3 inférence causale ·
 * 0 hors matière (rencontres). La semaine de lecture est un élément à part
 * (lecture: true) pour que la frise la dessine sans la compter.
 */
export const SEANCES = [
  { n: 1, court: 'Intro', date: '2026-09-03', partie: 1, titre: 'Introduction et les éléments fondamentaux de la recherche', resume: "Une question, les mots pour la poser, et ce qu'il faut installer.", deck: 'slides/seance-1/' },
  { n: 2, court: 'R et Positron', date: '2026-09-10', partie: 1, titre: 'Introduction à R et à Positron', resume: 'R à partir de zéro.', deck: 'slides/seance-2/' },
  { n: 3, court: 'Décrire', date: '2026-09-17', partie: 1, titre: 'Les statistiques descriptives et la visualisation des données', resume: "C'est quoi, la science ? Puis décrire une variable : sa forme, son centre, sa dispersion. Et la dessiner.", deck: 'slides/seance-3/' },
  { n: 4, court: 'Données', date: '2026-09-24', partie: 1, titre: 'Préparer ses données avec R', resume: 'Lire un codebook, recoder, gérer les valeurs manquantes.', note: "L'examen 1 ouvre aujourd'hui.", deck: 'slides/seance-4/' },
  { n: 5, court: 'Inférence', date: '2026-10-01', partie: 1, titre: "L'inférence statistique", resume: 'Ce que je vois dans un échantillon, puis-je le dire de toute la population ?', note: 'Examen 1 à remettre dimanche 4 octobre.', deck: 'slides/seance-5/' },
  { n: 6, court: 'Rencontres', date: '2026-10-08', partie: 0, titre: 'Rencontres individuelles', resume: "Pas de cours de la semaine : on se voit, un.e à la fois, avec les auxiliaires et le tuteur, pour le travail de mi-session." },
  { n: 7, court: 'Régression', date: '2026-10-15', partie: 2, titre: 'La régression linéaire simple', resume: 'Une droite qui résume une relation entre deux variables, et comment l’interpréter.', deck: 'slides/seance-7/' },
  { n: 8, court: 'Multiple', date: '2026-10-22', partie: 2, titre: 'La régression linéaire multiple', resume: 'Plusieurs variables explicatives à la fois. Ce que « contrôler pour » veut dire.', note: 'Travail de mi-session à remettre mercredi 28 octobre, pendant la semaine de lecture.', deck: 'slides/seance-8/' },
  { lecture: true, date: '2026-10-29', titre: 'Semaine de lecture', resume: 'Aucun cours du 26 au 30 octobre.' },
  { n: 9, court: 'Mesure et IA', date: '2026-11-05', partie: 2, titre: "Les variables latentes", resume: "Mesurer un concept latent et introduction aux grands modèles de langue.", deck: 'slides/seance-9/' },
  { n: 10, court: 'Causalité', date: '2026-11-12', partie: 3, titre: "Le problème fondamental de l'inférence causale", resume: 'On ne voit jamais les deux mondes à la fois. Tout part de là.', note: "L'examen 2 n'a pas lieu en classe : après la grève, il se fait à distance, du 19 au 22 novembre." },
  { n: 11, court: 'GOA', date: '2026-11-19', partie: 3, titre: 'Les graphes orientés acycliques (GOA)', resume: 'Dessiner ses hypothèses causales. Décider quoi contrôler, ou pas.', note: "L'examen 2 ouvre à 18h30 : à faire chez vous après le cours, à remettre dimanche 22 novembre à 18h30.", deck: 'slides/seance-11/' },
  { n: 12, court: 'Rencontres', date: '2026-11-26', partie: 0, titre: 'Rencontres individuelles', resume: "Pas de cours de la semaine : on revient sur l'examen 2 et on avance votre travail final, un.e à la fois." },
  { n: 13, court: 'Contourner', date: '2026-12-03', partie: 3, titre: 'Le problème fondamental, et comment le contourner', resume: "L'expérience aléatoire, puis quatre façons de s'en approcher quand on ne peut pas tirer au sort.", deck: 'slides/seance-13/' },
  { n: 14, court: 'Révision', date: '2026-12-10', partie: 3, titre: 'Révision, puis examen 3', resume: 'On revoit la session. Rien de nouveau.', note: 'Examen 3 en classe, de 17h20 à 18h20, après le cours · travail final vendredi 18 décembre.', examen: true }
];

export const PARTIES = [
  { n: 1, nom: 'Concepts de base', de: 1, a: 5 },
  { n: 2, nom: 'Régression', de: 7, a: 9 },
  { n: 3, nom: 'Inférence causale', de: 10, a: 14 }
];

/**
 * groupe: ex examens (45 %) · tr travaux (45 %) · dc Datacamp (10 %).
 * `ouvre` marks the first day an evaluation is available (examens 1 and 2);
 * between `ouvre` and `date` its status is « en cours ».
 * `fichier` (optional): download link for the evaluation's files, absolute URL
 * or a path from the site root. `bouton` is its label, `note` an optional hint.
 */
export const EVALUATIONS = [
  { id: 'examen1', nom: 'Examen 1 · Analyser des données avec R', court: 'Examen 1', groupe: 'ex', poids: 15, ouvre: '2026-09-24', date: '2026-10-04', heure: '23h59', mode: 'À distance, sur ordinateur · boîte de dépôt',
    fichier: 'https://github.com/pol2k/pol2000/releases/download/examen-1-a26/examen_1.zip', bouton: "Télécharger l'examen (.zip)",
    note: "Décompressez le fichier avant de l'ouvrir. Sur Windows : clic droit, puis « Extraire tout »." },
  { id: 'datacamp1', nom: 'Datacamp · 1re partie', court: 'DC 1', groupe: 'dc', poids: 5, date: '2026-10-25', heure: '23h59', mode: 'Tous les devoirs de la première moitié' },
  { id: 'misession', nom: 'Travail de mi-session', court: 'Mi-session', groupe: 'tr', poids: 20, date: '2026-10-28', heure: '23h59', mode: 'Individuel · PDF, boîte de dépôt',
    fichier: 'travaux/POL-2000_A26_travail_mi-session.pdf', bouton: 'Télécharger les consignes (PDF)' },
  { id: 'examen2', nom: 'Examen 2 · Les statistiques descriptives', court: 'Examen 2', groupe: 'ex', poids: 15, ouvre: '2026-11-19', date: '2026-11-22', heure: '18h30', mode: 'À distance, sur ordinateur · 72 heures, du jeudi 18h30 au dimanche 18h30 · boîte de dépôt',
    fichier: 'https://github.com/pol2k/pol2000/releases/download/examen-2-a26/examen_2.zip', bouton: "Télécharger l'examen (.zip)",
    note: "Décompressez le fichier avant de l'ouvrir. Sur Windows : clic droit, puis « Extraire tout »." },
  { id: 'examen3', nom: 'Examen 3 · Régressions linéaires simple et multiple', court: 'Examen 3', groupe: 'ex', poids: 15, date: '2026-12-10', heure: '17h20 à 18h20', mode: 'En classe, après le cours · sur papier, à livre ouvert · aucun appareil' },
  { id: 'final', nom: 'Travail final', court: 'Final', groupe: 'tr', poids: 25, date: '2026-12-18', heure: '23h59', mode: 'Individuel · PDF et dossier pol2000 en .zip, boîte de dépôt · Positron obligatoire',
    fichier: 'travaux/POL-2000_A26_travail_final.pdf', bouton: 'Télécharger les consignes (PDF)' },
  { id: 'datacamp2', nom: 'Datacamp · 1re et 2e parties', court: 'DC 2', groupe: 'dc', poids: 5, date: '2026-12-18', heure: '23h59', mode: 'Tous les devoirs de la session' }
];

export const EQUIPE = [
  { nom: 'Laurence-Olivier M. Foisy', role: 'Enseignant', photo: 'photo-foisy.jpg', pour: 'le cours, le plan, les notes, les cas particuliers', courriel: 'mail@mfoisy.com', principal: true },
  { nom: 'Jules Piral', role: 'Auxiliaire', photo: 'photo-piral.jpg', pour: 'R, les exercices, les travaux' },
  { nom: 'Marc-Antoine Dupuis', role: 'Auxiliaire', photo: 'photo-dupuis.jpg', pour: 'R, les exercices, les travaux' },
  { nom: 'Adam Ménard', role: 'Tuteur', photo: 'photo-menard.jpg', pour: 'quand ça décroche : on reprend depuis le début' }
];

/**
 * Un chapitre Datacamp par séance, dans l'ordre où Adrien Cloutier les a
 * donnés à l'hiver 2024 (liste épinglée sur Slack, reprise diapo après
 * diapo), posé sur le calendrier A26. Les semaines de rencontres et la
 * semaine de lecture n'ont rien. Deux échéances seulement : la 1re partie
 * (séances 1 à 8) au 25 octobre, tout (1re + 2e) au 18 décembre. Les noms
 * sont ceux de Datacamp, en anglais, pour qu'on les retrouve tels quels.
 */
const DC = 'https://app.datacamp.com/learn/courses/';
export const DEVOIRS = [
  { seance: 1, cours: 'Introduction to R', chapitre: 'Intro to basics', url: DC + 'free-introduction-to-r' },
  { seance: 2, cours: 'Introduction to R', chapitre: 'Vectors · Factors · Data frames', url: DC + 'free-introduction-to-r' },
  { seance: 3, cours: 'Introduction to Statistics in R', chapitre: 'Summary Statistics', url: DC + 'introduction-to-statistics-in-r' },
  { seance: 4, cours: 'Intermediate R', chapitre: 'Conditionals and Control Flow', url: DC + 'intermediate-r' },
  { seance: 5, cours: 'Introduction to the Tidyverse', chapitre: 'Data Wrangling · Grouping and Summarizing', url: DC + 'introduction-to-the-tidyverse' },
  { seance: 7, cours: 'Introduction to Data Visualization with ggplot2', chapitre: 'Introduction · Aesthetics', url: DC + 'introduction-to-data-visualization-with-ggplot2' },
  { seance: 8, cours: 'Introduction to Data Visualization with ggplot2', chapitre: 'Geometries · Themes', url: DC + 'introduction-to-data-visualization-with-ggplot2' },
  { seance: 9, cours: 'Introduction to Regression in R', chapitre: 'Simple Linear Regression', url: DC + 'introduction-to-regression-in-r' },
  { seance: 10, cours: 'Introduction to Regression in R', chapitre: 'Predictions and model objects', url: DC + 'introduction-to-regression-in-r' },
  { seance: 11, cours: 'Introduction to Regression in R', chapitre: 'Assessing model fit', url: DC + 'introduction-to-regression-in-r' },
  { seance: 13, cours: 'Introduction to Regression in R', chapitre: 'Simple logistic regression', url: DC + 'introduction-to-regression-in-r' }
];
