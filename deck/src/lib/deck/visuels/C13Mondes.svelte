<script>
  /**
   * Le problème fondamental de l'inférence causale, sur six personnes
   * (exemple fictif, dans l'esprit du tableau 7.1 d'Arel-Bundock 2021).
   * Intérêt pour la politique, de 0 à 10, sans et avec l'université. Tous
   * les chiffres viennent de src/lib/data/seance13c.js
   * (outils/seance13c_data.R). Les noms sont nouveaux : Marie et Julie
   * appartiennent à la séance 11.
   *
   * mode = 'dieu' : les deux mondes, comme si on pouvait tout voir.
   *   0  les deux colonnes;  1  l'effet de chacun;  2  l'effet moyen : 2.
   * mode = 'cache' : la vraie vie.
   *   0  les deux colonnes;  1  Léa, Félix et Anh vont à l'université;
   *   2  l'autre monde disparaît;  3  l'effet de chacun : ?, le problème
   *   fondamental.
   * mode = 'choix' : comparer deux groupes quand chacun choisit.
   *   0  les deux groupes;  1  leurs moyennes, 8 et 3;  2  écart 5, vrai
   *   effet 2;  3  ce qui était caché : 3 points d'avance au départ.
   * mode = 'piece' : à pile ou face.
   *   0  une pièce par personne;  1  Jade, Félix et Samuel à
   *   l'université;  2  un seul monde par personne;  3  moyennes, écart 2;
   *   4  la pièce ne regarde pas qui était déjà intéressé.
   * mode = 'relance' : et si la pièce était tombée autrement ?
   *   0  le tirage de 'piece' (écart 2);  1  un autre tirage (3,33);
   *   2  un autre (0,67);  3  les 20 tirages : de −1 à 5, 2 en moyenne.
   *
   * Le vocabulaire du livre est posé sur le tableau ('dieu') : résultats
   * potentiels, effet individuel, effet moyen.
   */
  import { brancherTemps } from '../temps.js';
  import { SIX, RELANCE } from '$lib/data/seance13c.js';

  let { mode = 'dieu' } = $props();

  const LEGENDES = {
    dieu: [
      'Six personnes. Pour chacune, deux résultats potentiels : son intérêt sans et avec l’université.',
      'L’effet individuel : la différence entre les deux mondes d’une même personne.',
      `L’effet varie d’une personne à l’autre. L’effet moyen : ${SIX.vrai} points.`
    ],
    cache: [
      'Les mêmes six personnes. Mais chacune ne prend qu’une route.',
      `${SIX.choix[0]}, ${SIX.choix[1]} et ${SIX.choix[2]} vont à l’université. Les trois autres, non.`,
      'L’autre monde disparaît. Personne ne le verra jamais.',
      'L’effet pour chaque personne devient impossible à calculer.'
    ],
    choix: [
      'On ne peut pas comparer une personne avec elle-même. Alors on compare deux groupes.',
      'On calcule la moyenne de chaque groupe.',
      `Écart : ${SIX.est_choix}. Le vrai effet : ${SIX.vrai}.`,
      `Ceux qui ont choisi l’université étaient déjà plus intéressés : ${SIX.depart} points d’avance au départ.`
    ],
    piece: [
      'Les mêmes six personnes. Cette fois, une pièce décide.',
      `${SIX.piece[0]}, ${SIX.piece[1]} et ${SIX.piece[2]} vont à l’université.`,
      'On n’observe toujours qu’un seul monde par personne.',
      `Écart : ${fr(SIX.est_piece)}. Le vrai effet : ${SIX.vrai}.`,
      'La pièce ne sait pas qui était déjà intéressé. Ici, elle tombe juste. Parfois, elle se trompe un peu.'
    ],
    relance: [
      `Le tirage d’avant : ${liste(RELANCE.tirages[0].membres)}. Écart : ${fr(RELANCE.tirages[0].estime)}. Mais la pièce aurait pu tomber autrement.`,
      `On relance la pièce : ${liste(RELANCE.tirages[1].membres)}. Léa et Anh, déjà intéressé.e.s, tombent du même côté. Écart : ${fr(RELANCE.tirages[1].estime)}.`,
      `On la relance encore : ${liste(RELANCE.tirages[2].membres)}. Cette fois, l’écart est trop petit : ${fr(RELANCE.tirages[2].estime)}.`,
      `Les ${RELANCE.n} tirages possibles donnent de ${fr(RELANCE.min)} à ${fr(RELANCE.max)}. En moyenne : ${fr(RELANCE.moy)}. Le hasard se trompe parfois, mais pas toujours dans le même sens.`
    ]
  };
  const LEG = LEGENDES[mode];

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: LEG.length - 1, lire: () => e, ecrire: (v) => (e = v) });
  });

  function fr(x) {
    const r = Math.round(x * 100) / 100;
    return String(r).replace('.', ',').replace('-', '−');
  }
  function liste(m) {
    return m.slice(0, -1).join(', ') + ' et ' + m[m.length - 1];
  }
  const signe = (x) => (x > 0 ? '+' + fr(x) : fr(x));

  // Qui va à l'université, selon le mode.
  const k = $derived(Math.min(e, RELANCE.tirages.length - 1));
  const groupe = $derived(mode === 'relance' ? RELANCE.tirages[k].membres : mode === 'piece' ? SIX.piece : SIX.choix);
  const P = $derived(SIX.noms.map((nom, i) => ({
    nom, sans: SIX.sans[i], avec: SIX.avec[i], effet: SIX.effet[i],
    univ: groupe.includes(nom),
    deja: SIX.choix.includes(nom) // les trois plus intéressés au départ
  })));

  // Ce qu'on voit de chaque case : 'vu', 'cache' (brouillard « ? »), 'gris'
  // (révélé après coup), 'vide'.
  function etat(p, col) {
    if (mode === 'dieu') {
      if (col === 'effet') return e >= 1 ? 'vu' : 'vide';
      return 'vu';
    }
    const observe = (col === 'avec') === p.univ;
    if (mode === 'cache') {
      if (col === 'effet') return e >= 3 ? 'cache' : 'vide';
      if (e < 2) return 'vu';
      return observe ? 'vu' : 'cache';
    }
    if (mode === 'choix') {
      if (col === 'effet') return 'vide';
      if (observe) return 'vu';
      return e >= 3 && p.univ ? 'gris' : 'cache';
    }
    if (mode === 'relance') {
      if (col === 'effet') return 'vide';
      return observe ? 'vu' : 'cache';
    }
    // piece
    if (col === 'effet') return 'vide';
    if (e < 2) return 'cache';
    return observe ? 'vu' : 'cache';
  }
  const groupeVu = $derived(mode === 'choix' || mode === 'relance' || (mode === 'cache' && e >= 1) || (mode === 'piece' && e >= 1));
  const montrerEffet = mode === 'dieu' || mode === 'cache';

  const X = { nom: 40, sans: 290, avec: 545, effet: 790 };
  const W = 190, H = 58, Y0 = 96, DY = 74;
  const y = (i) => Y0 + i * DY;
</script>

<div class="visuel c13m" bind:this={hote}>
  <svg viewBox="0 0 1400 600" role="img" aria-label="Six personnes fictives : Jade, Félix, Karim, Léa, Samuel et Anh. Leur intérêt pour la politique, sur 10, sans et avec l’université : Jade 3 et 6, Félix 6 et 8, Karim 2 et 3, Léa 7 et 8, Samuel 4 et 6, Anh 5 et 8. L’effet moyen de l’université est de 2 points. Dans la vraie vie, on ne voit qu’un des deux chiffres par personne. Quand les trois plus intéressés au départ choisissent l’université, les moyennes des groupes donnent 8 et 3, un écart de 5 : 2 points d’effet et 3 points d’avance au départ. À pile ou face, l’écart est de 2.">
    <!-- en-têtes -->
    <text x={X.sans + W / 2} y="58" class="c13m-tete">sans université</text>
    <text x={X.avec + W / 2} y="58" class="c13m-tete c13m-r">avec université</text>
    {#if montrerEffet}
      <text x={X.effet + 80} y="58" class="c13m-tete c13m-tete2" class:c13m-cachee={etat(P[0], 'effet') === 'vide'}>effet individuel</text>
    {/if}
    {#if mode === 'dieu'}
      <path d="M {X.sans} 36 V 26 H {X.avec + W} V 36" class="c13m-acc" />
      <text x={(X.sans + X.avec + W) / 2} y="16" class="c13m-voc">résultats potentiels</text>
    {/if}

    {#each P as p, i (p.nom)}
      {@const enU = groupeVu && p.univ}
      <!-- la rangée -->
      <rect x="20" y={y(i) - 6} width={montrerEffet ? 990 : 765} height={H + 12} class="c13m-rangee" class:c13m-u={enU} />
      {#if mode === 'piece'}
        <g transform="translate({X.nom + 18} {y(i) + H / 2})" class="c13m-piece" class:c13m-pile={e >= 1 && p.univ} class:c13m-tombee={e >= 1}>
          <g class="c13m-tourne"><circle r="16" />
          <text y="7">{e >= 1 ? (p.univ ? 'U' : '–') : '?'}</text></g>
        </g>
      {:else if mode === 'relance'}
        {#key k}
          <g transform="translate({X.nom + 18} {y(i) + H / 2})" class="c13m-piece c13m-tombee" class:c13m-pile={p.univ}>
            <g class="c13m-tourne"><circle r="16" />
            <text y="7">{p.univ ? 'U' : '–'}</text></g>
          </g>
        {/key}
      {/if}
      <text x={X.nom + (mode === 'piece' || mode === 'relance' ? 48 : 0)} y={y(i) + 40} class="c13m-nom" class:c13m-rn={enU}>{p.nom}</text>
      {#if (mode === 'choix' && e >= 3) || (mode === 'piece' && e >= 4) || mode === 'relance'}
        {#if p.deja}<text x={X.sans - 18} y={y(i) + 40} class="c13m-deja">●</text>{/if}
      {/if}

      {#each ['sans', 'avec'] as col (col)}
        {@const s = etat(p, col)}
        <g transform="translate({X[col]} {y(i)})">
          <rect width={W} height={H} class="c13m-case c13m-{s}" class:c13m-caser={col === 'avec'} />
          {#if s === 'vu' || s === 'gris'}
            <text x={W / 2} y="42" class="c13m-val" class:c13m-valg={s === 'gris'}>{p[col]}</text>
          {:else if s === 'cache'}
            <text x={W / 2} y="42" class="c13m-q">?</text>
          {/if}
        </g>
      {/each}

      {#if montrerEffet}
        {@const s = etat(p, 'effet')}
        <g transform="translate({X.effet} {y(i)})" class="c13m-eff" class:c13m-cachee={s === 'vide'}>
          {#if s === 'cache'}
            <text x="80" y="42" class="c13m-q c13m-qr">?</text>
          {:else}
            <text x="80" y="42" class="c13m-effv">{signe(p.effet)}</text>
          {/if}
        </g>
      {/if}
    {/each}

    <!-- panneau de droite -->
    {#if mode === 'dieu'}
      <g class="c13m-panneau" class:c13m-vu={e >= 2}>
        <text x="1190" y="250" class="c13m-gros">+{SIX.vrai}</text>
        <text x="1190" y="300" class="c13m-sous">effet moyen</text>
        <text x="1190" y="332" class="c13m-sous">de l’université</text>
      </g>
    {:else if mode === 'cache'}
      <g class="c13m-panneau" class:c13m-vu={e >= 3}>
        <rect x="1010" y="170" width="370" height="230" class="c13m-encadre" />
        <text x="1195" y="232" class="c13m-def">Le problème</text>
        <text x="1195" y="268" class="c13m-def">fondamental</text>
        <text x="1195" y="304" class="c13m-def">de l’inférence</text>
        <text x="1195" y="340" class="c13m-def">causale</text>
      </g>
    {:else if mode === 'relance'}
      <text x="800" y="118" class="c13m-sous c13m-g"><tspan class="c13m-rouge">●</tspan> déjà intéressé.e au départ</text>
      {#each RELANCE.tirages as t, j}
        <g class="c13m-panneau" class:c13m-vu={e >= j}>
          <text x="800" y={178 + j * 58} class="c13m-tir" class:c13m-tirr={j === k && e < 3}>{j + 1}. {t.membres.join(', ')}</text>
          <text x="1390" y={178 + j * 58} class="c13m-tir c13m-fin" class:c13m-tirr={j === k && e < 3}>écart : {fr(t.estime)}</text>
        </g>
      {/each}
      <g class="c13m-panneau" class:c13m-vu={e >= 3}>
        <line x1="800" x2="1390" y1="370" y2="370" class="c13m-filet" />
        <text x="800" y="420" class="c13m-sous c13m-g">les {RELANCE.n} tirages possibles : de {fr(RELANCE.min)} à {fr(RELANCE.max)}</text>
        <text x="800" y="484" class="c13m-ecart">en moyenne : {fr(RELANCE.moy)}</text>
        <text x="800" y="540" class="c13m-sous c13m-g">quand chacun choisit : {SIX.est_choix}, chaque fois</text>
      </g>
    {:else}
      {@const est = mode === 'piece' ? SIX.est_piece : SIX.est_choix}
      {@const mU = mode === 'piece' ? SIX.moy_piece_avec : SIX.moy_choix_avec}
      {@const mS = mode === 'piece' ? SIX.moy_piece_sans : SIX.moy_choix_sans}
      {@const pas = mode === 'piece' ? 3 : 1}
      <g class="c13m-panneau" class:c13m-vu={e >= pas}>
        <text x="800" y="150" class="c13m-lab c13m-r">groupe université</text>
        <rect x="800" y="164" width={mU * 52} height="44" class="c13m-barre c13m-barrer" />
        <text x={810 + mU * 52} y="198" class="c13m-mv">{fr(mU)}</text>
        <text x="800" y="270" class="c13m-lab">l’autre groupe</text>
        <rect x="800" y="284" width={mS * 52} height="44" class="c13m-barre" />
        <text x={810 + mS * 52} y="318" class="c13m-mv">{fr(mS)}</text>
      </g>
      <g class="c13m-panneau" class:c13m-vu={e >= pas + (mode === 'piece' ? 0 : 1)}>
        <text x="800" y="410" class="c13m-ecart">écart : {fr(est)}</text>
        <text x="800" y="456" class="c13m-sous c13m-g">vrai effet : {SIX.vrai}</text>
      </g>
      {#if mode === 'choix'}
        <g class="c13m-panneau" class:c13m-vu={e >= 3}>
          <text x="800" y="520" class="c13m-decomp">{SIX.est_choix} = {SIX.vrai} (l’effet) + {SIX.depart} (l’avance de départ)</text>
          <text x="800" y="560" class="c13m-sous c13m-g"><tspan class="c13m-rouge">●</tspan> déjà intéressé.e au départ</text>
        </g>
      {:else}
        <g class="c13m-panneau" class:c13m-vu={e >= 4}>
          <text x="800" y="520" class="c13m-sous c13m-g"><tspan class="c13m-rouge">●</tspan> déjà intéressé.e au départ :</text>
          <text x="800" y="556" class="c13m-sous c13m-g">la pièce ne le sait pas</text>
        </g>
      {/if}
    {/if}
  </svg>
  <p class="c13m-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="c13m-cap">Exemple fictif · intérêt pour la politique, de 0 à 10 · Arel-Bundock (2021), chapitre 7, tableau 7.1</p>
</div>

<style>
  .c13m { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 60vh; overflow: visible; }
  text { font-family: var(--dk-mono); }

  .c13m-tete { font-size: 24px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); transition: opacity 0.4s; }
  .c13m-r { fill: var(--dk-accent); }
  .c13m-tete2 { font-size: 20px; }
  .c13m-cachee { opacity: 0; }
  .c13m-voc { font-size: 20px; font-weight: 600; text-anchor: middle; fill: var(--dk-gris); }
  .c13m-acc { fill: none; stroke: var(--dk-gris-2); stroke-width: 2; }
  .c13m-tir { font-size: 24px; font-weight: 600; fill: var(--dk-gris); transition: fill 0.4s; }
  .c13m-tir.c13m-tirr { fill: var(--dk-accent); font-weight: 700; }
  .c13m-fin { text-anchor: end; }
  .c13m-filet { stroke: var(--dk-filet); stroke-width: 2; }

  .c13m-rangee { fill: transparent; transition: fill 0.5s; }
  .c13m-rangee.c13m-u { fill: var(--dk-fond-2); }
  .c13m-nom { font-size: 32px; font-weight: 700; fill: var(--dk-encre); transition: fill 0.5s; }
  .c13m-nom.c13m-rn { fill: var(--dk-accent); }
  .c13m-deja { font-size: 26px; fill: var(--dk-accent); text-anchor: middle; }

  .c13m-case { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 3; transition: fill 0.6s, stroke 0.6s, opacity 0.6s; }
  .c13m-case.c13m-caser { stroke: var(--dk-accent); }
  .c13m-case.c13m-cache { fill: var(--dk-fond-2); stroke: var(--dk-gris-2); stroke-dasharray: 8 6; }
  .c13m-case.c13m-gris { fill: var(--dk-fond); stroke: var(--dk-gris-2); stroke-dasharray: 8 6; }
  .c13m-case.c13m-vide { opacity: 0; }
  .c13m-val { font-size: 36px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .c13m-valg { fill: var(--dk-gris); font-style: italic; }
  .c13m-q { font-size: 36px; font-weight: 700; text-anchor: middle; fill: var(--dk-gris-2); }
  .c13m-qr { fill: var(--dk-accent); }

  .c13m-eff { transition: opacity 0.5s; }
  .c13m-effv { font-size: 34px; font-weight: 700; text-anchor: middle; fill: var(--dk-accent); }

  .c13m-piece circle { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 3; transition: fill 0.4s; }
  .c13m-piece text { font-size: 20px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .c13m-piece.c13m-pile circle { fill: var(--dk-accent); stroke: var(--dk-accent); }
  .c13m-piece.c13m-pile text { fill: white; }
  .c13m-tombee .c13m-tourne { animation: c13m-tourne 0.5s linear 2; }
  @keyframes c13m-tourne { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(0.05); } }

  .c13m-panneau { opacity: 0; transition: opacity 0.5s; }
  .c13m-panneau.c13m-vu { opacity: 1; }
  .c13m-gros { font-size: 120px; font-weight: 700; text-anchor: middle; fill: var(--dk-accent); }
  .c13m-sous { font-size: 24px; text-anchor: middle; fill: var(--dk-gris); }
  .c13m-g { text-anchor: start; }
  .c13m-encadre { fill: var(--dk-accent); }
  .c13m-def { font-size: 30px; font-weight: 700; text-anchor: middle; fill: white; }
  .c13m-lab { font-size: 22px; font-weight: 700; fill: var(--dk-encre); }
  .c13m-barre { fill: var(--dk-encre); }
  .c13m-barre.c13m-barrer { fill: var(--dk-accent); }
  .c13m-mv { font-size: 30px; font-weight: 700; fill: var(--dk-encre); }
  .c13m-ecart { font-size: 40px; font-weight: 700; fill: var(--dk-accent); }
  .c13m-rouge { fill: var(--dk-accent); }
  .c13m-decomp { font-size: 24px; font-weight: 700; fill: var(--dk-encre); }

  .c13m-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .c13m-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13m-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }

  @media (prefers-reduced-motion: reduce) {
    .c13m-tombee .c13m-tourne { animation: none; }
  }
</style>
