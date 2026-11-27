<script>
  /**
   * Le biais de variable omise, en marionnettes (l'exemple d'Arel-Bundock
   * 2021, ch. 8, p. 147) : le nombre de pompiers et les dommages montent et
   * descendent ensemble. Derrière le rideau, le feu tire les deux ficelles.
   *
   *   0  rideau fermé : deux jauges qui bougent ensemble, au même rythme;
   *   1  le rideau s'ouvre : le feu, ses deux ficelles. Un feu intense
   *      appelle plus de pompiers et fait plus de dommages;
   *   2  on contrôle l'intensité (cadre rouge) : le feu ne bouge plus. Les
   *      pompiers varient encore (la caserne la plus proche), et les
   *      dommages bougent en sens contraire.
   *
   * Schéma, aucune donnée. Animations CSS, aucun hasard.
   */
  import { brancherTemps } from '../temps.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 2, lire: () => e, ecrire: (v) => (e = v) });
  });

  const LEG = [
    'Plus il y a de pompiers sur un incendie, plus il y a de dommages.',
    'Le feu tire les deux ficelles : un feu intense appelle plus de pompiers, et il fait plus de dommages.',
    'On contrôle l’intensité du feu. À feu égal, plus de pompiers, moins de dommages.'
  ];
  const FLAMME = 'M 0 -96 C 26 -60 58 -40 52 6 C 48 40 22 60 0 60 C -22 60 -48 40 -52 6 C -58 -30 -30 -44 -14 -78 C -10 -50 4 -40 0 -96 Z';
</script>

<div class="visuel m13m" bind:this={hote}>
  <svg viewBox="0 0 1400 620" role="img" aria-label="Deux jauges, le nombre de pompiers et les dommages, montent et descendent ensemble. Derrière un rideau, l’intensité du feu tire les deux par des ficelles. Quand on contrôle l’intensité du feu, les dommages bougent en sens contraire des pompiers.">
    <!-- le feu, derrière le rideau -->
    <g transform="translate(700 150)">
      <g class="m13m-feu" class:m13m-fixe={e >= 2}>
        <path d={FLAMME} class="m13m-flamme" />
        <path d={FLAMME} class="m13m-coeur" transform="scale(0.45) translate(0 40)" />
      </g>
    </g>
    <text x="700" y="282" class="m13m-nom" class:m13m-vu={e >= 1}>Intensité du feu</text>
    <rect x="590" y="40" width="220" height="196" class="m13m-cadre" class:m13m-vu={e >= 2} />
    <text x="700" y="28" class="m13m-ctl" class:m13m-vu={e >= 2}>contrôlée</text>

    <!-- les ficelles -->
    <g class="m13m-ficelles" class:m13m-vu={e >= 1}>
      <path d="M 640 200 C 520 240 380 250 300 330" />
      <path d="M 760 200 C 880 240 1020 250 1100 330" />
    </g>

    <!-- le rideau -->
    <g class="m13m-rideau" class:m13m-ouvert={e >= 1}>
      <rect x="520" y="20" width="180" height="270" class="m13m-pan m13m-g" />
      <rect x="700" y="20" width="180" height="270" class="m13m-pan m13m-d" />
      <line x1="510" y1="20" x2="890" y2="20" class="m13m-tringle" />
      <text x="700" y="166" class="m13m-q" class:m13m-cache={e >= 1}>?</text>
    </g>

    <!-- les deux jauges -->
    {#each [{ x: 220, nom: 'Pompiers', cls: 'm13m-a' }, { x: 1020, nom: 'Dommages', cls: 'm13m-b' }] as j (j.nom)}
      <g>
        <rect x={j.x} y="330" width="160" height="230" class="m13m-cuve" />
        <rect x={j.x} y="330" width="160" height="230" class="m13m-niveau {j.cls}" class:m13m-inverse={e >= 2 && j.cls === 'm13m-b'} class:m13m-bis={e >= 2 && j.cls === 'm13m-a'} />
        <text x={j.x + 80} y="604" class="m13m-nom m13m-vu">{j.nom}</text>
      </g>
    {/each}

    <!-- à feu égal : l'effet des pompiers -->
    <g class="m13m-effet" class:m13m-vu={e >= 2}>
      <path d="M 400 470 L 990 470" />
      <path d="M 970 452 L 1000 470 L 970 488" class="m13m-pointe" />
      <text x="695" y="452">moins de dommages</text>
    </g>
  </svg>
  <p class="m13m-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="m13m-cap">Schéma, aucune donnée · l’exemple d’Arel-Bundock (2021, chapitre 8)</p>
</div>

<style>
  .m13m { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 56vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .m13m-flamme { fill: var(--dk-accent); }
  .m13m-coeur { fill: #ffc103; }
  .m13m-feu { transform-box: fill-box; transform-origin: 50% 100%; animation: m13m-pouls 3.2s ease-in-out infinite; }
  .m13m-feu.m13m-fixe { animation: none; transform: scale(0.8); }
  .m13m-nom { font-size: 30px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); opacity: 0; transition: opacity 0.5s 0.4s; }
  .m13m-vu { opacity: 1; }
  .m13m-cadre { fill: none; stroke: var(--dk-accent); stroke-width: 7; opacity: 0; transition: opacity 0.4s; }
  .m13m-cadre.m13m-vu { opacity: 1; }
  .m13m-ctl { font-size: 24px; font-weight: 700; fill: var(--dk-accent); text-anchor: middle; opacity: 0; transition: opacity 0.4s; }
  .m13m-ctl.m13m-vu { opacity: 1; }
  .m13m-ficelles path { fill: none; stroke: var(--dk-encre); stroke-width: 3; stroke-dasharray: 2 7; stroke-linecap: round; }
  .m13m-ficelles { opacity: 0; transition: opacity 0.6s 0.5s; }
  .m13m-ficelles.m13m-vu { opacity: 1; }
  .m13m-pan { fill: var(--dk-encre); transform-box: fill-box; transform-origin: top; transition: transform 0.9s cubic-bezier(0.4, 0, 0.2, 1); }
  /* le rideau se lève */
  .m13m-ouvert .m13m-pan { transform: scaleY(0); }
  .m13m-pan.m13m-d { transition-delay: 0.08s; }
  .m13m-tringle { stroke: var(--dk-encre); stroke-width: 6; transition: opacity 0.4s 0.6s; }
  .m13m-ouvert .m13m-tringle { opacity: 0; }
  .m13m-q { font-size: 90px; font-weight: 700; fill: var(--dk-fond); text-anchor: middle; transition: opacity 0.3s; }
  .m13m-q.m13m-cache { opacity: 0; }
  .m13m-cuve { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 4; }
  .m13m-niveau { fill: var(--dk-encre); transform-box: fill-box; transform-origin: bottom; animation: m13m-jauge 3.2s ease-in-out infinite; }
  .m13m-niveau.m13m-inverse { fill: var(--dk-accent); animation-name: m13m-jauge-inv; }
  /* au contrôle, les deux jauges repartent ensemble : l'opposition se voit */
  .m13m-niveau.m13m-bis { animation-name: m13m-jauge-bis; }
  .m13m-effet { opacity: 0; transition: opacity 0.5s 0.5s; }
  .m13m-effet.m13m-vu { opacity: 1; }
  .m13m-effet path { fill: none; stroke: var(--dk-accent); stroke-width: 5; }
  .m13m-effet .m13m-pointe { fill: none; }
  .m13m-effet text { font-size: 26px; font-weight: 700; fill: var(--dk-accent); text-anchor: middle; }
  .m13m-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .m13m-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .m13m-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
  @keyframes m13m-pouls { 0%, 100% { transform: scale(0.55); } 50% { transform: scale(1.1); } }
  @keyframes m13m-jauge { 0%, 100% { transform: scaleY(0.25); } 50% { transform: scaleY(0.92); } }
  @keyframes m13m-jauge-bis { 0%, 100% { transform: scaleY(0.25); } 50% { transform: scaleY(0.92); } }
  @keyframes m13m-jauge-inv { 0%, 100% { transform: scaleY(0.75); } 50% { transform: scaleY(0.35); } }
  @media (prefers-reduced-motion: reduce) {
    .m13m-feu, .m13m-niveau { animation: none; }
    .m13m-pan, .m13m-nom, .m13m-ficelles, .m13m-effet, .m13m-cadre, .m13m-ctl { transition: none; }
  }
</style>
