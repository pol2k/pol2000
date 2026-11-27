/**
 * Les graphes de la séance 13 (les biais), dessinés par Goa.svelte avec les
 * conventions de la séance 11 : une boîte par variable, une flèche par
 * effet, un cadre rouge pour une variable contrôlée. Ouvert ou fermé est
 * calculé par src/lib/deck/goa.js (goa.test.js vérifie ces graphes aussi).
 *
 * Sources. Arel-Bundock (2021) : les livres et la performance scolaire
 * (ch. 8, p. 148-149), le biais de publication (ch. 9, p. 160-161, d'après
 * McElreath). Les coefficients sont ceux des simulations de
 * outils/seance13_data.R.
 */

export const GOA13 = {
  // ---------- variable omise : l'éducation des parents (ch. 8)
  // Arêtes : 0 l'effet des livres, 1-2 l'éducation des parents.
  livres: {
    x: 'livres', y: 'performance',
    noeuds: [
      { id: 'educ_parents', label: 'Éducation\ndes parents', x: 380, y: 0 },
      { id: 'livres', label: 'Livres à\nla maison', x: 0, y: 260 },
      { id: 'performance', label: 'Performance\nscolaire', x: 760, y: 260 }
    ],
    aretes: [
      ['livres', 'performance', 0.5],
      ['educ_parents', 'livres', 1],
      ['educ_parents', 'performance', 2]
    ]
  },

  // ---------- sélection sur une collision : le biais de publication (ch. 9)
  publication: {
    x: 'rigueur', y: 'interet',
    noeuds: [
      { id: 'rigueur', label: 'Rigueur', x: 0, y: 0 },
      { id: 'interet', label: 'Intérêt', x: 760, y: 0 },
      { id: 'publie', label: 'Publié', x: 380, y: 240 }
    ],
    aretes: [
      ['rigueur', 'publie'],
      ['interet', 'publie']
    ]
  },

  // ---------- un contrôle mal mesuré (ch. 10, figure 10.3)
  controle: {
    x: 'X', y: 'Y',
    noeuds: [
      { id: 'Z', label: 'Z', x: 330, y: 0 },
      { id: 'X', label: 'X', x: 0, y: 220 },
      { id: 'Y', label: 'Y', x: 660, y: 220 }
    ],
    aretes: [
      ['X', 'Y', 1],
      ['Z', 'X', 1],
      ['Z', 'Y', 1]
    ]
  }
};
