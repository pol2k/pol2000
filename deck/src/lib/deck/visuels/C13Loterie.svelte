<script>
  /**
   * Une expérience naturelle : Bhavnani (2009), Mumbai, telle que la raconte
   * Arel-Bundock (2021, ch. 13, p. 203-205). Aux élections municipales de
   * 1997, un siège sur trois est réservé aux femmes; les quartiers qui
   * reçoivent un siège réservé sont tirés au sort. En 2002, parmi les sièges qui ne sont plus réservés, les
   * femmes sont-elles plus souvent élues dans ces sièges ?
   *
   *   0  la grille des quartiers (18 carrés, schématiques) et la loterie;
   *   1  le tirage : 6 boules sur 18 deviennent rouges, les 6 quartiers
   *      correspondants aussi (« réservé »);
   *   2  2002, sièges plus réservés : la loterie s'efface, les quartiers réservés en
   *      1997 gardent un contour rouge; deux barres : une femme élue dans
   *      21,6 % des sièges réservés en 1997, 3,7 % des autres;
   *   3  l'écart (17,9 points) est marqué : c'est une expérience naturelle.
   *
   * Chiffres : régression du livre, constante 0,037, coefficient 0,179,
   * p = 0,0017 (0,037 + 0,179 = 0,216). La grille ne montre pas qui a gagné
   * en 2002 : six quartiers ne peuvent pas porter un taux de 21,6 %.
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
    'Mumbai, 1997 : un siège sur trois est réservé aux femmes.',
    'Ce n’est pas le chercheur qui tire au sort : c’est la ville.',
    'En 2002, parmi les sièges qui ne sont plus réservés : une femme en gagne 21,6 % s’ils l’étaient en 1997, 3,7 % sinon.',
    'Le hasard l’a fait pour nous : c’est une expérience naturelle.'
  ];

  // Arel-Bundock (2021, p. 203-205)
  const TAUX = [21.6, 3.7];
  const U = 15; // 1 point de pourcentage = 15
  const fr = (v) => String(v).replace('.', ',');

  // 18 quartiers, 6 réservés (un sur trois), choisis à la main
  const TIRES = [1, 4, 6, 9, 14, 17];
  const C = 112, G = 18;
  const QUART = Array.from({ length: 18 }, (_, i) => ({
    x: 60 + (i % 6) * (C + G),
    y: 110 + Math.floor(i / 6) * (C + G),
    tire: TIRES.includes(i),
    rang: TIRES.indexOf(i)
  }));

  // la loterie : un tambour, 18 boules en trois rangées
  const TX = 1110, TY = 280, TR = 130;
  const BOULES = Array.from({ length: 18 }, (_, i) => {
    const r = Math.floor(i / 6), c = i % 6;
    return { x: TX - 82 + c * 30 + (r % 2) * 15, y: TY + 10 + r * 28, tire: TIRES.includes(i) };
  });
</script>

<div class="visuel c13l" bind:this={hote}>
  <svg viewBox="0 0 1400 600" role="img" aria-label="Mumbai, 1997&#8239;: un siège sur trois est réservé aux femmes, et la ville tire au sort les quartiers concernés. En 2002, parmi les sièges qui ne sont plus réservés, une femme gagne 21,6&#8239;% de ceux qui avaient été réservés en 1997, contre 3,7&#8239;% des autres. Le hasard a formé les deux groupes&#8239;: c’est une expérience naturelle.">
    <!-- l'année -->
    <text x="60" y="64" class="c13l-an">{e >= 2 ? '2002' : '1997'}</text>
    <text x="200" y="64" class="c13l-sous-an">{e >= 2 ? 'sièges qui ne sont plus réservés' : 'élections municipales, Mumbai'}</text>

    <!-- les quartiers -->
    {#each QUART as q, i (i)}
      <rect x={q.x} y={q.y} width={C} height={C}
        class="c13l-q" class:c13l-res={e === 1 && q.tire} class:c13l-trace={e >= 2 && q.tire}
        style="--d: {e === 1 ? 0.9 + q.rang * 0.15 : 0}s" />
      {#if q.tire}
        <text x={q.x + C / 2} y={q.y + C / 2 + 7} class="c13l-mot" class:c13l-vu={e === 1}
          style="--d: {e === 1 ? 0.9 + q.rang * 0.15 : 0}s">réservé</text>
      {/if}
    {/each}
    <g class="c13l-cle" class:c13l-vu={e >= 1}>
      <rect x="60" y="514" width="34" height="34" class="c13l-q" class:c13l-res={e < 2} class:c13l-trace={e >= 2} />
      <text x="110" y="540" class="c13l-cle-t">{e >= 2 ? 'réservé en 1997' : 'réservé aux femmes'}</text>
    </g>

    <!-- la loterie -->
    <g class="c13l-loto" class:c13l-cache={e >= 2}>
      <text x={TX} y={TY - TR - 26} class="c13l-tit">tirage au sort</text>
      <circle cx={TX} cy={TY} r={TR} class="c13l-tambour" />
      <g class="c13l-roule" class:c13l-tourne={e === 1} style="transform-origin: {TX}px {TY}px">
        <line x1={TX - TR} y1={TY} x2={TX + TR} y2={TY} class="c13l-axe" />
        <line x1={TX} y1={TY - TR} x2={TX} y2={TY + TR} class="c13l-axe" />
        {#each BOULES as b, i (i)}
          <circle cx={b.x} cy={b.y} r="12" class="c13l-boule" class:c13l-br={e >= 1 && b.tire} />
        {/each}
      </g>
      <line x1={TX} y1={TY + TR} x2={TX} y2={TY + TR + 40} class="c13l-pied" />
      <line x1={TX - 80} y1={TY + TR + 40} x2={TX + 80} y2={TY + TR + 40} class="c13l-pied" />
      <text x={TX} y={TY + TR + 84} class="c13l-sous" class:c13l-vu={e >= 1}>6 quartiers sur 18</text>
    </g>

    <!-- 2002 : le résultat -->
    <g class="c13l-res2" class:c13l-vu={e >= 2}>
      <text x="880" y="140" class="c13l-tit c13l-g">une femme élue en 2002</text>
      <text x="880" y="210" class="c13l-lab">sièges réservés en 1997</text>
      <rect x="880" y="224" width={TAUX[0] * U} height="50" class="c13l-barre c13l-rouge" />
      <text x={880 + TAUX[0] * U + 12} y="261" class="c13l-val">{fr(TAUX[0])}&#8239;%</text>
      <text x="880" y="334" class="c13l-lab">autres sièges</text>
      <rect x="880" y="348" width={TAUX[1] * U} height="50" class="c13l-barre" />
      <text x={880 + TAUX[1] * U + 12} y="385" class="c13l-val">{fr(TAUX[1])}&#8239;%</text>
    </g>
    <g class="c13l-ecart" class:c13l-vu={e >= 3}>
      <text x="880" y="456" class="c13l-eff">écart&#8239;: 17,9 points</text>
      <text x="880" y="488" class="c13l-sous c13l-g">deux groupes formés au hasard</text>
    </g>
  </svg>
  <p class="c13l-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="c13l-cap">Bhavnani (2009) · Arel-Bundock (2021), p.&#8239;203-205</p>
</div>

<style>
  .c13l { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 60vh; overflow: visible; }
  text { font-family: var(--dk-mono); }

  .c13l-an { font-size: 44px; font-weight: 700; fill: var(--dk-encre); }
  .c13l-sous-an { font-size: 22px; fill: var(--dk-gris); }

  .c13l-q { fill: var(--dk-fond-2); stroke: var(--dk-encre); stroke-width: 3; transition: fill 0.4s var(--d, 0s), stroke 0.4s; }
  .c13l-q.c13l-res { fill: var(--dk-accent); stroke: var(--dk-accent); }
  .c13l-q.c13l-trace { fill: white; stroke: var(--dk-accent); stroke-width: 5; }
  .c13l-mot { font-size: 20px; font-weight: 700; text-anchor: middle; fill: white; opacity: 0; transition: opacity 0.4s var(--d, 0s); }
  .c13l-cle-t { font-size: 21px; fill: var(--dk-encre); }

  .c13l-tit { font-size: 26px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .c13l-tit.c13l-g, .c13l-sous.c13l-g { text-anchor: start; }
  .c13l-sous { font-size: 21px; text-anchor: middle; fill: var(--dk-gris); opacity: 0; transition: opacity 0.4s; }
  .c13l-ecart .c13l-sous { opacity: 1; }

  .c13l-loto { transition: opacity 0.5s; }
  .c13l-loto.c13l-cache { opacity: 0; }
  .c13l-tambour { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 4; }
  .c13l-axe { stroke: var(--dk-filet); stroke-width: 2; }
  .c13l-pied { stroke: var(--dk-encre); stroke-width: 4; }
  .c13l-boule { fill: var(--dk-encre); transition: fill 0.3s 0.9s; }
  .c13l-boule.c13l-br { fill: var(--dk-accent); }
  .c13l-roule.c13l-tourne { animation: c13l-tourne 0.9s ease-in-out 1; }
  @keyframes c13l-tourne { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

  .c13l-res2, .c13l-ecart, .c13l-cle { opacity: 0; transition: opacity 0.5s; }
  .c13l-lab { font-size: 21px; fill: var(--dk-encre); }
  .c13l-barre { fill: var(--dk-encre); }
  .c13l-barre.c13l-rouge { fill: var(--dk-accent); }
  .c13l-val { font-size: 30px; font-weight: 700; fill: var(--dk-encre); }
  .c13l-manque { fill: none; stroke: var(--dk-accent); stroke-width: 3; stroke-dasharray: 10 7; }
  .c13l-eff { font-size: 24px; font-weight: 700; fill: var(--dk-accent); }

  .c13l-vu { opacity: 1; }

  .c13l-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .c13l-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13l-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }

  @media (prefers-reduced-motion: reduce) {
    .c13l-roule.c13l-tourne { animation: none; }
    .c13l-q, .c13l-mot, .c13l-boule, .c13l-loto, .c13l-res2, .c13l-ecart, .c13l-cle, .c13l-sous { transition: none; }
  }
</style>
