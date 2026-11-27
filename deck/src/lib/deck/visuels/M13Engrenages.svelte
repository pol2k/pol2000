<script>
  /**
   * Le biais de simultanéité (Arel-Bundock 2021, ch. 11, figure 11.2b) :
   * deux roues dentées engrenées. Quand l'une tourne, l'autre tourne. On
   * voit qu'elles tournent ensemble, pas laquelle pousse.
   *
   *   0  une manivelle sur les dépenses militaires : elles entraînent la
   *      guerre (un rival attaque avant d'être dépassé);
   *   1  la manivelle passe sur la guerre : la menace pousse à s'armer;
   *   2  deux manivelles : la causalité va dans les deux sens. Une boucle,
   *      qu'un GOA ne peut pas dessiner (séance 11 : acyclique).
   *
   * Schéma, aucune donnée. Rotation CSS, aucun hasard.
   */
  import { brancherTemps } from '../temps.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 2, lire: () => e, ecrire: (v) => (e = v) });
  });

  // Une roue dentée : n dents, rayon intérieur r1, extérieur r2, centrée en 0.
  function roue(n, r1, r2) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * Math.PI;
      const d = (2 * Math.PI) / n;
      const p = (ang, r) => `${(r * Math.cos(ang)).toFixed(1)} ${(r * Math.sin(ang)).toFixed(1)}`;
      pts.push(p(a, r1), p(a + d * 0.12, r2), p(a + d * 0.45, r2), p(a + d * 0.57, r1));
    }
    return 'M ' + pts.join(' L ') + ' Z';
  }
  const R1 = 132, R2 = 160, N = 14;
  const D = roue(N, R1, R2);
  const AX = 556, BX = AX + R1 + R2 + 6, CY = 270;
  const LEG = [
    'Les dépenses militaires poussent vers la guerre : un rival attaque avant d’être dépassé.',
    'La guerre pousse les dépenses militaires : la menace pousse à s’armer.',
    'Les deux à la fois : une boucle. Un GOA ne peut pas la dessiner, et la régression ne sait pas quelle roue pousse.'
  ];
  const manivelleX = $derived(e === 0 || e === 2);
  const manivelleY = $derived(e >= 1);
</script>

<div class="visuel m13e" bind:this={hote}>
  <svg viewBox="0 0 1400 600" role="img" aria-label="Deux roues dentées engrenées : les dépenses militaires et la guerre. Une manivelle sur l’une, puis sur l’autre, puis sur les deux : la causalité va dans les deux sens.">
    <defs>
      <marker id="m13e-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="pte" /></marker>
    </defs>
    <!-- la roue X -->
    <g class="roue horaire" style="transform-origin: {AX}px {CY}px">
      <path d={D} transform="translate({AX} {CY})" class="dents" />
      <circle cx={AX} cy={CY} r="24" class="axe-r" />
      <line x1={AX} y1={CY} x2={AX} y2={CY - 100} class="rayon" />
    </g>
    <!-- la roue Y, décalée d'une demi-dent -->
    <g class="roue antihoraire" style="transform-origin: {BX}px {CY}px">
      <path d={D} transform="translate({BX} {CY}) rotate({180 / N + 180})" class="dents" />
      <circle cx={BX} cy={CY} r="24" class="axe-r" />
      <line x1={BX} y1={CY} x2={BX} y2={CY - 100} class="rayon" />
    </g>

    <!-- les manivelles -->
    <g class="manivelle" class:vu={manivelleX}>
      <path d="M {AX - R2 - 20} {CY} L {AX - R2 - 110} {CY}" />
      <circle cx={AX - R2 - 110} cy={CY} r="18" />
      <text x={AX - R2 - 65} y={CY - 30}>pousse</text>
    </g>
    <g class="manivelle" class:vu={manivelleY}>
      <path d="M {BX + R2 + 20} {CY} L {BX + R2 + 110} {CY}" />
      <circle cx={BX + R2 + 110} cy={CY} r="18" />
      <text x={BX + R2 + 65} y={CY - 30}>pousse</text>
    </g>

    <text x={AX} y={CY + R2 + 60} class="nom">Dépenses militaires</text>
    <text x={BX} y={CY + R2 + 60} class="nom">Guerre</text>

    <!-- les flèches causales -->
    <path d="M {AX + 40} {CY + R2 + 100} L {BX - 40} {CY + R2 + 100}" class="fl" class:vu={e === 0 || e === 2} marker-end="url(#m13e-p)" />
    <path d="M {BX - 40} {CY + R2 + 126} L {AX + 40} {CY + R2 + 126}" class="fl" class:vu={e >= 1} marker-end="url(#m13e-p)" />
  </svg>
  <p class="legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="cap">Schéma, aucune donnée · l’exemple d’Arel-Bundock (2021, chapitre 11)</p>
</div>

<style>
  .m13e { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 56vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .roue { transform-box: view-box; }
  .horaire { animation: m13e-h 6s linear infinite; }
  .antihoraire { animation: m13e-a 6s linear infinite; }
  .dents { fill: var(--dk-fond-2); stroke: var(--dk-encre); stroke-width: 4; stroke-linejoin: round; }
  .axe-r { fill: var(--dk-encre); }
  .rayon { stroke: var(--dk-encre); stroke-width: 6; }
  .manivelle { opacity: 0; transition: opacity 0.4s; }
  .manivelle.vu { opacity: 1; }
  .manivelle path { stroke: var(--dk-accent); stroke-width: 12; stroke-linecap: round; }
  .manivelle circle { fill: var(--dk-accent); }
  .manivelle text { font-size: 24px; font-weight: 700; fill: var(--dk-accent); text-anchor: middle; }
  .nom { font-size: 30px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .fl { fill: none; stroke: var(--dk-accent); stroke-width: 6; opacity: 0; transition: opacity 0.4s; }
  .fl.vu { opacity: 1; }
  .pte { fill: var(--dk-accent); }
  .legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
  @keyframes m13e-h { to { transform: rotate(360deg); } }
  @keyframes m13e-a { to { transform: rotate(-360deg); } }
  @media (prefers-reduced-motion: reduce) { .horaire, .antihoraire { animation: none; } .manivelle, .fl { transition: none; } }
</style>
