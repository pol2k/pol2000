<script>
  /**
   * La sélection dans le traitement (Arel-Bundock 2021, ch. 9, p. 165-166),
   * avec les deux mondes de la séance 11. Les personnes choisissent
   * l'université. Celles qui ont une forte aptitude y vont plus souvent, et
   * elles gagneraient plus de toute façon.
   *
   *   0  deux revenus moyens : les diplômé.e.s et les autres. L'écart, 14;
   *   1  une troisième barre, en pointillé : les mêmes diplômé.e.s dans le
   *      monde sans université. On ne l'observe jamais; la simulation la
   *      connaît;
   *   2  l'écart se coupe en deux : l'effet de l'université (5) et le biais
   *      de sélection (le reste).
   *
   * Les moyennes viennent de TRAITEMENT (outils/seance13_data.R,
   * set.seed(2026)). En milliers de dollars, données simulées.
   */
  import { brancherTemps } from '../temps.js';
  import { TRAITEMENT as T } from '$lib/data/seance13.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 2, lire: () => e, ecrire: (v) => (e = v) });
  });

  const BAS = 480, ECH = 6.4; // 6,4 unités par millier de dollars
  const hy = (v) => BAS - v * ECH;
  const v1 = (x) => x.toFixed(1).replace('.', ',');
  // Les écarts se calculent sur les moyennes arrondies : la salle qui
  // soustrait les barres à l'écran tombe sur les mêmes chiffres.
  const r1 = (x) => Math.round(x * 10) / 10;
  const ECART = r1(T.diplomes) - r1(T.autres), EFFET = r1(T.diplomes) - r1(T.diplomes_sans), SEL = r1(T.diplomes_sans) - r1(T.autres);
  const BARRES = [
    { x: 140, v: T.autres, nom: 'Les autres', cls: '' , vu: 0 },
    { x: 520, v: T.diplomes, nom: 'Diplômé.e.s', cls: 'plein', vu: 0 },
    { x: 860, v: T.diplomes_sans, nom: 'Diplômé.e.s,', nom2: 'sans l’université', cls: 'fantome', vu: 1 }
  ];
  const BX = 1180;
  const LEG = [
    `Les diplômé.e.s gagnent ${v1(ECART)} de plus, en moyenne.`,
    'Les mêmes diplômé.e.s, dans le monde sans université : on ne l’observe jamais.',
    `L’écart mélange deux choses : l’effet de l’université (${v1(EFFET)}) et le biais de sélection (${v1(SEL)}).`
  ];
</script>

<div class="visuel m13c" bind:this={hote}>
  <svg viewBox="0 0 1400 600" role="img" aria-label="Revenu moyen simulé : les autres 45,5, les diplômés 59,6. Les mêmes diplômés sans l’université auraient 54,6. L’écart de 14 se coupe en un effet de l’université de 5 et un biais de sélection de 9.">
    <line x1="100" y1={BAS} x2="1140" y2={BAS} class="sol" />
    {#each BARRES as b (b.x)}
      <g class="barre {b.cls}" class:vu={e >= b.vu}>
        <rect x={b.x} y={hy(b.v)} width="240" height={b.v * ECH} style="transform: scaleY({e >= b.vu ? 1 : 0})" />
        <text x={b.x + 120} y={b.cls === 'fantome' ? hy(b.v) + 44 : hy(b.v) - 16} class="val">{v1(b.v)}</text>
        <text x={b.x + 120} y={BAS + 40} class="nom">{b.nom}</text>
        {#if b.nom2}<text x={b.x + 120} y={BAS + 74} class="nom">{b.nom2}</text>{/if}
      </g>
    {/each}

    <!-- les repères vers l'accolade -->
    <line x1="380" y1={hy(T.autres)} x2={BX} y2={hy(T.autres)} class="repere" />
    <line x1="760" y1={hy(T.diplomes)} x2={BX} y2={hy(T.diplomes)} class="repere" />
    <line x1="1100" y1={hy(T.diplomes_sans)} x2={BX} y2={hy(T.diplomes_sans)} class="repere" class:vu={e >= 1} class:cache={e < 1} />

    <!-- l'écart entier -->
    <g class="ecart" class:pale={e >= 2}>
      <path d="M {BX} {hy(T.diplomes)} L {BX + 20} {hy(T.diplomes)} L {BX + 20} {hy(T.autres)} L {BX} {hy(T.autres)}" />
      <text x={BX + 36} y={(hy(T.diplomes) + hy(T.autres)) / 2 + 10}>écart {v1(ECART)}</text>
    </g>
    <!-- coupé en deux -->
    <g class="part effet" class:vu={e >= 2}>
      <path d="M {BX + 20} {hy(T.diplomes) + 3} L {BX + 20} {hy(T.diplomes_sans) - 3}" />
      <text x={BX + 36} y={(hy(T.diplomes) + hy(T.diplomes_sans)) / 2 + 10}>effet {v1(EFFET)}</text>
    </g>
    <g class="part biais" class:vu={e >= 2}>
      <path d="M {BX + 20} {hy(T.diplomes_sans) + 3} L {BX + 20} {hy(T.autres) - 3}" />
      <text x={BX + 36} y={(hy(T.diplomes_sans) + hy(T.autres)) / 2 + 10}>sélection {v1(SEL)}</text>
    </g>
  </svg>
  <p class="legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="cap">Données simulées · set.seed(2026) · revenu annuel moyen, en milliers de dollars · l’exemple d’Arel-Bundock (2021, chapitre 9)</p>
</div>

<style>
  .m13c { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 54vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .sol { stroke: var(--dk-encre); stroke-width: 3; }
  .barre { opacity: 0; transition: opacity 0.4s; }
  .barre.vu { opacity: 1; }
  .barre rect { fill: var(--dk-gris-2); transform-box: fill-box; transform-origin: bottom; transition: transform 1s cubic-bezier(0.4, 0, 0.2, 1); }
  .barre.plein rect { fill: var(--dk-encre); }
  .barre.fantome rect { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 4; stroke-dasharray: 12 8; }
  .val { font-size: 32px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .nom { font-size: 26px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .repere { stroke: var(--dk-gris); stroke-width: 2; stroke-dasharray: 4 6; transition: opacity 0.4s; }
  .repere.cache { opacity: 0; }
  .ecart path { fill: none; stroke: var(--dk-encre); stroke-width: 4; }
  .ecart text { font-size: 28px; font-weight: 700; fill: var(--dk-encre); }
  .ecart { transition: opacity 0.4s; }
  .ecart.pale { opacity: 0; }
  .part { opacity: 0; transition: opacity 0.5s 0.3s; }
  .part.vu { opacity: 1; }
  .part path { fill: none; stroke-width: 12; }
  .part text { font-size: 28px; font-weight: 700; }
  .effet path { stroke: #2f6db5; }
  .effet text { fill: #2f6db5; }
  .biais path { stroke: var(--dk-accent); }
  .biais text { fill: var(--dk-accent); }
  .legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
  @media (prefers-reduced-motion: reduce) { .barre, .barre rect, .repere, .ecart, .part { transition: none; } }
</style>
