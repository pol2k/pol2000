<script>
  /**
   * La puissance statistique. Un vrai effet existe, mais il est petit
   * (PUISSANCE.vrai, en points sur 10). 40 équipes l’étudient, chacune
   * avec 20 personnes par groupe (données simulées par
   * outils/seance13c_data.R). Une ligne par étude : le point est l’estimé,
   * le trait est l’intervalle de confiance à 95 %.
   *
   *   0  l’axe, la ligne « aucun effet » (0) et le vrai effet en rouge;
   *   1  les 40 études apparaissent l’une après l’autre, en noir; la
   *      puissance de chaque étude s’affiche en haut à droite;
   *   2  les études « significatives » passent au rouge, les autres au gris;
   *   3  la moyenne des significatives (PUISSANCE.moy_sig) : un triangle
   *      rouge sous l’axe, loin du vrai effet, nommé à sa droite;
   *   4  les 40 études mises ensemble (PUISSANCE.ensemble) : une ligne
   *      épaisse en noir, sous les autres, avec un intervalle étroit qui ne
   *      touche pas 0.
   *
   * Aucun hasard dans le dessin : les lignes suivent l’ordre de
   * PUISSANCE.etudes.
   */
  import { brancherTemps } from '../temps.js';
  import { PUISSANCE } from '$lib/data/seance13c.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 4, lire: () => e, ecrire: (v) => (e = v) });
  });

  const num = (v, d) => String(Math.round(v * 10 ** d) / 10 ** d).replace('.', ',').replace('-', '−');
  const f1 = (v) => num(v, 1);
  const f2 = (v) => num(v, 2);
  const P = PUISSANCE;
  const ENS = P.ensemble;
  const PCT = `${Math.round(P.puissance * 100)} %`;

  const LEG = [
    `Un vrai effet existe, mais il est petit : ${f1(P.vrai)} point sur 10.`,
    `${P.k} équipes l’étudient, avec ${P.n} personnes par groupe chacune.`,
    `Seulement ${P.n_sig} sur ${P.k} trouvent un effet « significatif ». Les autres ne concluent rien.`,
    `Et celles qui trouvent un effet l’exagèrent : ${f1(P.moy_sig)} en moyenne, au lieu de ${f1(P.vrai)}.`,
    `Mises ensemble, les ${P.k} études retrouvent le vrai effet : ${f2(ENS.est)}.`
  ];

  // L'axe : de −2,5 à 3,5.
  const AMIN = -2.5, AMAX = 3.5, X0 = 140, X1 = 1260;
  const x = (v) => X0 + ((v - AMIN) / (AMAX - AMIN)) * (X1 - X0);
  const HAUT = 92, PAS = 9;
  const YENS = HAUT + (P.k - 1) * PAS + 44;
  const AXE = YENS + 34;
  const TICKS = [-2, -1, 0, 1, 2, 3];

  const LIGNES = P.etudes.map((t, i) => ({
    y: HAUT + i * PAS,
    xb: x(t.bas),
    xh: x(t.haut),
    xe: x(t.est),
    sig: t.sig,
    d: i * 0.04
  }));
  const XZ = x(0);
  const XV = x(P.vrai);
  const XM = x(P.moy_sig);
</script>

<div class="visuel c13p" bind:this={hote}>
  <svg viewBox="0 0 1400 {AXE + 82}" role="img" aria-label="Quarante petites études estiment un vrai effet de {f1(P.vrai)} point sur 10. Leurs intervalles sont larges et touchent presque tous 0. Seulement {P.n_sig} sur {P.k} sont significatives, et leur estimé moyen est de {f1(P.moy_sig)}. Mises ensemble, les {P.k} études donnent {f2(ENS.est)}, avec un intervalle de {f2(ENS.bas)} à {f2(ENS.haut)}.">
    <!-- 1 : la puissance de chaque étude -->
    <text x={X1 + 30} y="30" class="c13p-lab c13p-puis c13p-fin" class:c13p-vu={e >= 1}>puissance de chaque étude&#8239;: {PCT}</text>

    <!-- aucun effet (0) et vrai effet -->
    <line x1={XZ} y1="80" x2={XZ} y2={AXE} class="c13p-zero" />
    <text x={XZ - 12} y="66" class="c13p-zero-t c13p-fin">aucun effet</text>
    <line x1={XV} y1="80" x2={XV} y2={AXE} class="c13p-vrai" />
    <text x={XV + 12} y="66" class="c13p-vrai-t">vrai effet&#8239;: {f1(P.vrai)}</text>

    <!-- l'axe -->
    <line x1={X0 - 30} y1={AXE} x2={X1 + 30} y2={AXE} class="c13p-axe" />
    {#each TICKS as t (t)}
      <line x1={x(t)} y1={AXE} x2={x(t)} y2={AXE + 12} class="c13p-axe" />
      <text x={x(t)} y={AXE + 40} class="c13p-tick">{f1(t)}</text>
    {/each}
    <text x={X0 - 30} y={AXE + 72} class="c13p-tick c13p-debut">effet estimé (points sur 10)</text>

    <!-- 1 : les 40 études; 2 : significatives en rouge, les autres en gris -->
    {#each LIGNES as l, i (i)}
      <g class="c13p-et" class:c13p-vu={e >= 1}
        class:c13p-sig={e >= 2 && l.sig}
        class:c13p-non={e >= 2 && !l.sig}
        style="--d: {l.d}s">
        <line x1={l.xb} y1={l.y} x2={l.xh} y2={l.y} />
        <circle cx={l.xe} cy={l.y} r="3.5" />
      </g>
    {/each}

    <!-- 3 : la moyenne des significatives -->
    <g class="c13p-lab" class:c13p-vu={e >= 3}>
      <path d="M {XM} {AXE + 48} L {XM + 14} {AXE + 72} L {XM - 14} {AXE + 72} Z" class="c13p-tri" />
      <text x={XM + 28} y={AXE + 72} class="c13p-nom c13p-r c13p-debut">moyenne des {P.n_sig}&#8239;: {f1(P.moy_sig)}</text>
    </g>

    <!-- 4 : les 40 ensemble -->
    <g class="c13p-lab" class:c13p-vu={e >= 4}>
      <line x1={X0 - 30} y1={YENS - 22} x2={X1 + 30} y2={YENS - 22} class="c13p-sep" />
      <text x={X0 - 30} y={YENS + 8} class="c13p-nom c13p-debut">les {P.k} ensemble</text>
      <line x1={x(ENS.bas)} y1={YENS} x2={x(ENS.haut)} y2={YENS} class="c13p-ens" />
      <circle cx={x(ENS.est)} cy={YENS} r="10" class="c13p-ens-pt" />
      <text x={x(ENS.haut) + 16} y={YENS + 8} class="c13p-nom c13p-debut">{f2(ENS.est)}</text>
    </g>
  </svg>
  <p class="c13p-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="c13p-cap">Données simulées dans R (set.seed(2026)) · outils/seance13c_data.R</p>
</div>

<style>
  .c13p { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 60vh; overflow: visible; }
  text { font-family: var(--dk-mono); }

  .c13p-zero { stroke: var(--dk-gris); stroke-width: 2.5; stroke-dasharray: 8 7; }
  .c13p-zero-t { font-size: 22px; fill: var(--dk-gris); }
  .c13p-vrai { stroke: var(--dk-accent); stroke-width: 4; }
  .c13p-vrai-t { font-size: 24px; font-weight: 700; fill: var(--dk-accent); }

  .c13p-axe { stroke: var(--dk-encre); stroke-width: 3; }
  .c13p-tick { font-size: 22px; text-anchor: middle; fill: var(--dk-gris); }
  .c13p-fin { text-anchor: end; }
  .c13p-debut { text-anchor: start; }
  .c13p-tick.c13p-debut, .c13p-nom.c13p-debut { text-anchor: start; }

  .c13p-et { opacity: 0; transition: opacity 0.2s; }
  .c13p-et.c13p-vu { opacity: 1; transition: opacity 0.3s var(--d); }
  .c13p-et line { stroke: var(--dk-encre); stroke-width: 3; transition: stroke 0.4s; }
  .c13p-et circle { fill: var(--dk-encre); transition: fill 0.4s; }
  .c13p-et.c13p-sig line { stroke: var(--dk-accent); stroke-width: 4; }
  .c13p-et.c13p-sig circle { fill: var(--dk-accent); }
  .c13p-et.c13p-non line { stroke: var(--dk-gris-2); }
  .c13p-et.c13p-non circle { fill: var(--dk-gris-2); }

  .c13p-lab { opacity: 0; transition: opacity 0.2s; }
  .c13p-lab.c13p-vu { opacity: 1; transition: opacity 0.5s; }
  .c13p-puis { font-size: 22px; font-weight: 700; fill: var(--dk-encre); }
  .c13p-nom { font-size: 24px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .c13p-r { fill: var(--dk-accent); }
  .c13p-tri { fill: var(--dk-accent); }
  .c13p-sep { stroke: var(--dk-filet); stroke-width: 2; }
  .c13p-ens { stroke: var(--dk-encre); stroke-width: 8; }
  .c13p-ens-pt { fill: var(--dk-encre); }

  .c13p-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .c13p-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13p-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }

  @media (prefers-reduced-motion: reduce) {
    .c13p-et, .c13p-et.c13p-vu, .c13p-et line, .c13p-et circle, .c13p-lab, .c13p-lab.c13p-vu { transition: none; }
  }
</style>
