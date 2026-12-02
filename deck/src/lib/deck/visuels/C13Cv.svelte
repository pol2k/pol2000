<script>
  /**
   * Une vraie expérience aléatoire : Bertrand et Mullainathan (2004), « Are
   * Emily and Greg More Employable than Lakisha and Jamal? », telle que la
   * raconte Arel-Bundock (2021, ch. 12, p. 190-191). Des CV fictifs
   * envoyés à environ 1 300 offres d'emploi à Boston et à Chicago; le hasard
   * décide si l'offre reçoit un nom fréquent chez les Blancs (Emily, Greg,
   * Allison, Brett) ou chez les Afro-Américains (Lakisha, Jamal, Ebony,
   * Kareem). Les CV sont identiques, sauf le nom.
   *
   *   0  deux CV identiques, ligne pour ligne, noms cachés; un « = » entre
   *      chaque paire de lignes;
   *   1  une pièce entre les deux, à la hauteur du nom : les noms
   *      apparaissent (Emily, Lakisha);
   *   2  les taux de rappel pour une entrevue : 9,65 % et 6,4 %;
   *   3  seul le nom change : la ligne du nom est en rouge, un « ≠ »
   *      remplace la pièce, et l'écart (3,25 points, environ 50 % de rappels
   *      en plus) est marqué en pointillé rouge sur la barre de droite.
   *
   * Même étude qu'Importance.svelte (séance 5). Les lignes des CV sont
   * schématiques : on ne montre pas de contenu qui n'est pas rapporté.
   * Échelle des barres : 10 % = 400.
   */
  import { brancherTemps } from '../temps.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 3, lire: () => e, ecrire: (v) => (e = v) });
  });

  const LEG = [
    'Deux CV identiques, ligne pour ligne.',
    'Le hasard choisit le nom envoyé à chaque offre d’emploi.',
    'Rappelé.e.s pour une entrevue : 9,65 % contre 6,4 %.',
    'Seul le nom change : l’écart est l’effet du nom. Vous l’avez vu à la séance 5.'
  ];

  // Arel-Bundock (2021, p. 190-191)
  const TAUX = [9.65, 6.4];
  const U = 40; // 1 point de pourcentage = 40
  const fr = (v) => String(v).replace('.', ',');

  const CV = [
    { x: 100, nom: 'Emily', groupe: 'noms perçus comme blancs' },
    { x: 900, nom: 'Lakisha', groupe: 'noms perçus comme afro-américains' }
  ];
  // lignes schématiques du CV : [y, largeur]
  const DIPL = [[186, 300], [210, 240]];
  const EXP = [[290, 320], [314, 280], [338, 200]];
</script>

<div class="visuel c13v" bind:this={hote}>
  <svg viewBox="0 0 1400 580" role="img" aria-label="Deux CV identiques, sauf le nom. Le hasard décide si une offre d’emploi reçoit un CV au nom perçu comme blanc, Emily, ou perçu comme afro-américain, Lakisha. Rappelés pour une entrevue&#8239;: 9,65&#8239;% contre 6,4&#8239;%. Seul le nom change&#8239;: l’écart est l’effet du nom.">
    {#each CV as c, k (c.nom)}
      <!-- le CV -->
      <rect x={c.x} y="30" width="400" height="350" class="c13v-cv" />
      <rect x={c.x} y="30" width="400" height="84" class="c13v-tete" class:c13v-rouge={e >= 3} />
      <rect x={c.x + 30} y="58" width="200" height="28" class="c13v-cache" class:c13v-fondu={e >= 1} />
      <text x={c.x + 30} y="84" class="c13v-nom" class:c13v-vu={e >= 1} class:c13v-r={e >= 3}>{c.nom}</text>

      <text x={c.x + 30} y="162" class="c13v-rub">diplôme</text>
      {#each DIPL as [y, w] (y)}<rect x={c.x + 30} {y} width={w} height="10" class="c13v-l" />{/each}
      <text x={c.x + 30} y="266" class="c13v-rub">expérience</text>
      {#each EXP as [y, w] (y)}<rect x={c.x + 30} {y} width={w} height="10" class="c13v-l" />{/each}

      <!-- les rappels -->
      <g class="c13v-res" class:c13v-vu={e >= 2}>
        <text x={c.x} y="432" class="c13v-grp">{c.groupe}</text>
        <rect x={c.x} y="446" width={TAUX[k] * U} height="46" class="c13v-barre" />
        <text x={c.x + TAUX[k] * U + 12} y="480" class="c13v-val">{fr(TAUX[k])}&#8239;%</text>
      </g>
    {/each}

    <!-- entre les deux : = ligne pour ligne -->
    <text x="700" y="215" class="c13v-egal" class:c13v-pale={e >= 3}>=</text>
    <text x="700" y="330" class="c13v-egal" class:c13v-pale={e >= 3}>=</text>

    <!-- la pièce, à la hauteur du nom -->
    <g class="c13v-piece" class:c13v-vu={e >= 1 && e < 3} transform="translate(700 72)">
      <g class="c13v-tourne"><circle r="34" /><text y="10">?</text></g>
      <text y="76" class="c13v-hasard">au hasard</text>
    </g>
    <text x="700" y="96" class="c13v-diff" class:c13v-vu={e >= 3}>≠</text>
    <g class="c13v-offres" class:c13v-vu={e >= 1}>
      <text x="700" y="388" class="c13v-sous">≈ 1 300 offres</text>
      <text x="700" y="414" class="c13v-sous">Boston, Chicago</text>
    </g>

    <!-- l'écart : ce qui manque à Lakisha -->
    <g class="c13v-ecart" class:c13v-vu={e >= 3}>
      <text x="700" y="550" class="c13v-eff" text-anchor="middle">≈ 50&#8239;% de rappels en plus pour les noms perçus comme blancs</text>
    </g>
  </svg>
  <p class="c13v-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="c13v-cap">Bertrand et Mullainathan (2004) · Arel-Bundock (2021), p.&#8239;190-191</p>
</div>

<style>
  .c13v { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 60vh; overflow: visible; }
  text { font-family: var(--dk-mono); }

  .c13v-cv { fill: white; stroke: var(--dk-encre); stroke-width: 3; }
  .c13v-tete { fill: var(--dk-fond-2); stroke: var(--dk-encre); stroke-width: 3; transition: stroke 0.4s; }
  .c13v-tete.c13v-rouge { stroke: var(--dk-accent); stroke-width: 4; }
  .c13v-cache { fill: var(--dk-gris-2); transition: opacity 0.4s; }
  .c13v-nom { font-size: 36px; font-weight: 700; fill: var(--dk-encre); opacity: 0; transition: opacity 0.4s 0.6s, fill 0.4s; }
  .c13v-nom.c13v-r { fill: var(--dk-accent); }
  .c13v-rub { font-size: 21px; fill: var(--dk-gris); }
  .c13v-l { fill: var(--dk-filet); }

  .c13v-egal { font-size: 64px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); transition: fill 0.4s; }
  .c13v-egal.c13v-pale { fill: var(--dk-gris-2); }
  .c13v-diff { font-size: 72px; font-weight: 700; text-anchor: middle; fill: var(--dk-accent); opacity: 0; transition: opacity 0.4s; }

  .c13v-piece { opacity: 0; transition: opacity 0.4s; }
  .c13v-piece circle { fill: var(--dk-accent); }
  .c13v-piece text { fill: white; font-size: 30px; font-weight: 700; text-anchor: middle; }
  .c13v-piece .c13v-hasard { fill: var(--dk-accent); font-size: 22px; font-weight: 400; }
  .c13v-piece.c13v-vu .c13v-tourne { animation: c13v-tourne 0.5s linear 3; }
  @keyframes c13v-tourne { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(0.05); } }

  .c13v-sous { font-size: 20px; text-anchor: middle; fill: var(--dk-gris); }
  .c13v-offres, .c13v-res, .c13v-ecart { opacity: 0; transition: opacity 0.5s; }

  .c13v-grp { font-size: 20px; fill: var(--dk-encre); }
  .c13v-barre { fill: var(--dk-encre); }
  .c13v-val { font-size: 30px; font-weight: 700; fill: var(--dk-encre); }
  .c13v-manque { fill: none; stroke: var(--dk-accent); stroke-width: 3; stroke-dasharray: 10 7; }
  .c13v-eff { font-size: 22px; font-weight: 700; fill: var(--dk-accent); }

  .c13v-vu { opacity: 1; }
  .c13v-fondu { opacity: 0; }

  .c13v-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .c13v-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13v-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }

  @media (prefers-reduced-motion: reduce) {
    .c13v-piece.c13v-vu .c13v-tourne { animation: none; }
    .c13v-nom, .c13v-cache, .c13v-piece, .c13v-offres, .c13v-res, .c13v-ecart, .c13v-diff { transition: none; }
  }
</style>
