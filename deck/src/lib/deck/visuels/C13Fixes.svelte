<script>
  /**
   * Les effets fixes : comparer chacun avec lui-même (Arel-Bundock 2021,
   * ch. 15, p. 225-229). Fait écho à la séance 5 (Importance.svelte), où
   * Sevi, Arel-Bundock et Blais (2019) donnaient « 0,5 point de moins ».
   *
   *   0  le tableau 15.1 dessiné : Brome-Missisquoi, quatre partis, trois
   *      élections fédérales (2008, 2011, 2015), une ligne par parti; les
   *      points rouges sont des candidates;
   *   1  comparer d'un parti à l'autre est trompeur (une comparaison entre
   *      partis, en gris, barrée); on compare chaque parti avec lui-même
   *      (les lignes s'épaississent);
   *   2  à droite, les quatre estimés de Sevi, Arel-Bundock et Blais (2019),
   *      34 000 candidatures, 1921-2015, écart femmes − hommes en points de
   *      vote : tous ensemble −8,4; dans chaque parti −3,2; dans chaque
   *      parti et chaque élection −1,6; dans chaque parti, dans chaque
   *      circonscription −0,5 (en rouge, le 0,5 point de la séance 5);
   *   3  ce qu'il faut croire : ce qui fausse la comparaison ne change pas
   *      dans le temps.
   *
   * Nombres écrits à la main, faute de jeu de données : le tableau 15.1 et
   * les quatre estimés, tels que rapportés par Arel-Bundock (2021,
   * p. 226-229). Aucun hasard dans le dessin.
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
    'Brome-Missisquoi : quatre partis, trois élections. Les points rouges : une candidate.',
    'Les partis diffèrent pour des raisons qu’on ne mesure pas. Alors on compare chaque parti avec lui-même.',
    'Écart femmes − hommes, en points de vote : il fond quand on compare chacun avec lui-même.',
    'Ce qu’il faut croire : ce qui fausse la comparaison ne change pas dans le temps.'
  ];

  // Arel-Bundock (2021), tableau 15.1 : % des votes; f = candidate.
  const ANS = [2008, 2011, 2015];
  const PARTIS = [
    { nom: 'Libéral', v: [32.8, 22.1, 43.9], f: [0, 0, 0] },
    { nom: 'Néo-démocrate', v: [9.1, 42.6, 24.5], f: [1, 0, 1] },
    { nom: 'Bloc', v: [35.2, 21.3, 17.5], f: [0, 1, 0] },
    { nom: 'Conservateur', v: [18.7, 11.9, 11.5], f: [0, 0, 0] }
  ];

  // Sevi, Arel-Bundock et Blais (2019), rapportés p. 228-229.
  const ESTIMES = [
    { v: -8.4, t: 'tous ensemble' },
    { v: -3.2, t: 'dans chaque parti' },
    { v: -1.6, t: '+ dans chaque élection' },
    { v: -0.5, t: 'dans chaque parti, dans chaque circonscription' }
  ];

  // Graphique de gauche.
  const X = [200, 380, 560];
  const Y = (v) => 520 - v * 9;
  const TICKS = [0, 10, 20, 30, 40, 50];
  const pts = (p) => p.v.map((v, k) => `${X[k]},${Y(v)}`).join(' ');

  // Escalier de droite : 60 px par point, zéro à droite.
  const ZERO = 1340;
  const PX = 60;
  const fr = (v) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(1).replace('.', ',');

  // La comparaison entre partis, barrée : 2008, la néo-démocrate contre le libéral.
  const NPD08 = Y(9.1);
  const LIB08 = Y(32.8);
</script>

<div class="visuel c13f" bind:this={hote}>
  <svg viewBox="0 0 1400 600" role="img" aria-label="Brome-Missisquoi, élections fédérales de 2008, 2011 et 2015 : le vote des quatre partis, avec leurs candidates en rouge. Comparer un parti à l’autre est trompeur : on compare chaque parti avec lui-même. Sevi, Arel-Bundock et Blais (2019), 34 000 candidatures de 1921 à 2015 : l’écart entre femmes et hommes est de −8,4 points tous ensemble, −3,2 dans chaque parti, −1,6 dans chaque parti et chaque élection, −0,5 dans chaque parti, dans chaque circonscription.">
    <!-- Gauche : le tableau 15.1 -->
    <g class="c13f-gauche" class:c13f-recul={e >= 2}>
      <text x="80" y="36" class="c13f-titre-axe">Brome-Missisquoi, % des votes</text>
      {#each TICKS as t (t)}
        <line x1="130" y1={Y(t)} x2="580" y2={Y(t)} class="c13f-grille" />
        <text x="118" y={Y(t) + 7} class="c13f-tick">{t}</text>
      {/each}
      {#each ANS as a, k (a)}
        <text x={X[k]} y="560" class="c13f-an">{a}</text>
      {/each}

      <!-- 1 : une comparaison entre partis, barrée -->
      <g class="c13f-entre" class:c13f-vu={e >= 1}>
        <line x1="168" y1={NPD08} x2="168" y2={LIB08} class="c13f-entre-l" />
        <line x1="150" y1={(NPD08 + LIB08) / 2 - 18} x2="186" y2={(NPD08 + LIB08) / 2 + 18} class="c13f-barre" />
        <line x1="150" y1={(NPD08 + LIB08) / 2 + 18} x2="186" y2={(NPD08 + LIB08) / 2 - 18} class="c13f-barre" />
      </g>

      {#each PARTIS as p (p.nom)}
        <polyline points={pts(p)} class="c13f-ligne" class:c13f-epais={e >= 1} />
        <text x="582" y={Y(p.v[2]) + 7} class="c13f-parti">{p.nom}</text>
      {/each}
      <!-- les points, les candidates par-dessus (en 2011, Bloc et Libéral se touchent) -->
      {#each [0, 1] as f (f)}
        {#each PARTIS as p (p.nom)}
          {#each p.v as v, k (k)}
            {#if p.f[k] === f}
              <circle cx={X[k]} cy={Y(v)} r="11" class="c13f-pt" class:c13f-f={f === 1} />
            {/if}
          {/each}
        {/each}
      {/each}
    </g>

    <!-- Droite : les quatre estimés -->
    <g class="c13f-droite" class:c13f-vu={e >= 2}>
      <line x1="745" y1="20" x2="745" y2="580" class="c13f-sep" />
      <text x="780" y="36" class="c13f-titre-axe">écart femmes − hommes, en points</text>
      <text x="780" y="64" class="c13f-src">34 000 candidatures, 1921-2015</text>
      <line x1={ZERO} y1="88" x2={ZERO} y2="540" class="c13f-zero" />
      <text x={ZERO} y="570" class="c13f-an">0</text>
      {#each ESTIMES as s, i (s.t)}
        <g class="c13f-marche" style="--d: {i * 0.35}s">
          <text x="780" y={122 + i * 112} class="c13f-lab">{s.t}</text>
          <rect x={ZERO + s.v * PX} y={136 + i * 112} width={-s.v * PX} height="40" class="c13f-barre-e" class:c13f-rouge={i === 3} />
          <text x={ZERO + s.v * PX - 12} y={166 + i * 112} class="c13f-val" class:c13f-rouge-t={i === 3}>{fr(s.v)}</text>
        </g>
      {/each}
    </g>
  </svg>
  <p class="c13f-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="c13f-cap">Arel-Bundock (2021), tableau 15.1, p. 226-229 · Sevi, Arel-Bundock et Blais (2019)</p>
</div>

<style>
  .c13f { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 60vh; overflow: visible; }
  text { font-family: var(--dk-mono); }

  .c13f-titre-axe { font-size: 22px; font-weight: 700; fill: var(--dk-encre); }
  .c13f-src { font-size: 20px; fill: var(--dk-gris); }
  .c13f-grille { stroke: var(--dk-filet); stroke-width: 2; }
  .c13f-tick { font-size: 20px; fill: var(--dk-gris); text-anchor: end; }
  .c13f-an { font-size: 22px; fill: var(--dk-encre); text-anchor: middle; }

  .c13f-gauche { transition: opacity 0.5s; }
  .c13f-gauche.c13f-recul { opacity: 0.4; }
  .c13f-ligne { fill: none; stroke: var(--dk-gris-2); stroke-width: 2; stroke-linejoin: round; transition: stroke 0.4s, stroke-width 0.4s; }
  .c13f-ligne.c13f-epais { stroke: var(--dk-encre); stroke-width: 5; }
  .c13f-pt { fill: var(--dk-encre); stroke: var(--dk-fond); stroke-width: 3; }
  .c13f-pt.c13f-f { fill: var(--dk-accent); }
  .c13f-parti { font-size: 20px; font-weight: 600; fill: var(--dk-encre); }

  .c13f-entre { opacity: 0; transition: opacity 0.4s; }
  .c13f-entre.c13f-vu { opacity: 1; }
  .c13f-entre-l { stroke: var(--dk-gris-2); stroke-width: 3; stroke-dasharray: 8 7; }
  .c13f-barre { stroke: var(--dk-gris); stroke-width: 4; }

  .c13f-droite { opacity: 0; transition: opacity 0.3s; }
  .c13f-droite.c13f-vu { opacity: 1; }
  .c13f-sep { stroke: var(--dk-filet); stroke-width: 2; }
  .c13f-zero { stroke: var(--dk-encre); stroke-width: 3; }
  .c13f-marche { opacity: 0; transition: opacity 0.4s; }
  .c13f-vu .c13f-marche { opacity: 1; transition-delay: var(--d); }
  .c13f-lab { font-size: 21px; fill: var(--dk-encre); }
  .c13f-barre-e { fill: var(--dk-encre); }
  .c13f-barre-e.c13f-rouge { fill: var(--dk-accent); }
  .c13f-val { font-size: 26px; font-weight: 700; fill: var(--dk-encre); text-anchor: end; }
  .c13f-val.c13f-rouge-t { fill: var(--dk-accent); }

  .c13f-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .c13f-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13f-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }

  @media (prefers-reduced-motion: reduce) {
    .c13f-gauche, .c13f-ligne, .c13f-entre, .c13f-droite, .c13f-marche, .c13f-vu .c13f-marche { transition: none; }
  }
</style>
