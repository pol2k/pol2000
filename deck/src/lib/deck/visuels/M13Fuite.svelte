<script>
  /**
   * Une variable de contrôle mal mesurée (Arel-Bundock 2021, ch. 10,
   * figure 10.3) : une vanne qui fuit. Z agit sur X et sur Y; il faut le
   * contrôler (règle 2 de la séance 11).
   *
   *   0  rien n'est contrôlé : Z envoie des points vers X et vers Y.
   *      L'estimé vaut 1,50, le vrai effet 1;
   *   1  on contrôle Z : Z ne varie plus, rien n'en part. L'estimé : 1,00;
   *   2  on ne connaît que Z mesuré avec une erreur : le cadre est en
   *      pointillé, une partie des points passe encore. L'estimé : 1,34.
   *
   * Estimés et part qui passe : CONTROLE (outils/seance13_data.R,
   * set.seed(2026)). Les points : Flux.svelte.
   */
  import { brancherTemps } from '../temps.js';
  import Flux from './Flux.svelte';
  import { CONTROLE as C } from '$lib/data/seance13.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 2, lire: () => e, ecrire: (v) => (e = v) });
  });

  const XY = 'M 290 430 L 870 430';
  const ZX = 'M 470 150 L 200 370';
  const ZY = 'M 690 150 L 960 370';
  const v2 = (x) => x.toFixed(2).replace('.', ',');
  const est = $derived(e === 0 ? C.sans : e === 1 ? C.avec : C.mesure);
  // la jauge : de 0,5 à 2
  const GY = (v) => 520 - ((v - 0.5) / 1.5) * 440;
  const LEG = [
    `Z agit sur X et sur Y. Sans contrôle, R donne ${v2(C.sans)} au lieu de ${v2(C.vrai)}.`,
    `On contrôle Z : rien n’en part. R donne ${v2(C.avec)}.`,
    `On n’a que Z mesuré avec une erreur : le contrôle fuit. R donne ${v2(C.mesure)}.`
  ];
</script>

<div class="visuel m13u" bind:this={hote}>
  <svg viewBox="0 0 1400 580" role="img" aria-label="Z agit sur X et sur Y. Sans contrôle, l’estimé de l’effet de X vaut 1,50 au lieu de 1. En contrôlant Z, 1,00. En contrôlant une mesure imparfaite de Z, une partie de l’information passe encore : 1,34.">
    <defs>
      <marker id="m13u-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="pt-f" /></marker>
    </defs>
    <path d={XY} class="fleche" marker-end="url(#m13u-p)" />
    <path d={ZX} class="fleche" marker-end="url(#m13u-p)" />
    <path d={ZY} class="fleche" marker-end="url(#m13u-p)" />
    <Flux d={ZX} actif={e !== 1} arret={e === 2 ? 0.14 : 1} passe={e === 2 ? C.passe : 0} rouge n={4} duree={2.2} r={10} />
    <Flux d={ZY} actif={e !== 1} arret={e === 2 ? 0.14 : 1} passe={e === 2 ? C.passe : 0} rouge n={4} duree={2.2} r={10} />

    <g class="n"><rect x="470" y="50" width="220" height="100" /><text x="580" y="114">Z</text></g>
    <g class="n"><rect x="60" y="380" width="230" height="100" /><text x="175" y="444">X</text></g>
    <g class="n"><rect x="870" y="380" width="230" height="100" /><text x="985" y="444">Y</text></g>

    <!-- la vanne -->
    <rect x="452" y="32" width="256" height="136" class="cadre" class:vu={e >= 1} class:fuit={e === 2} />
    <text x="580" y="20" class="ctl" class:vu={e >= 1}>{e === 2 ? 'Z mesuré avec une erreur' : 'contrôlé'}</text>

    <!-- la jauge de l'estimé -->
    <line x1="1270" y1={GY(0.5)} x2="1270" y2={GY(2)} class="regle" />
    {#each [0.5, 1, 1.5, 2] as t (t)}
      <line x1="1260" y1={GY(t)} x2="1280" y2={GY(t)} class="regle" />
      <text x="1300" y={GY(t) + 8} class="t">{v2(t).replace(',00', '').replace(',50', ',5')}</text>
    {/each}
    <line x1="1240" y1={GY(C.vrai)} x2="1300" y2={GY(C.vrai)} class="vrai" />
    <text x="1328" y={GY(C.vrai) + 8} class="eti-v">vrai</text>
    <g class="curseur" style="transform: translateY({GY(est)}px)">
      <circle cx="1270" cy="0" r="16" />
      <text x="1226" y="9" class="eti-e">{v2(est)}</text>
    </g>
    <text x="1270" y="560" class="ttl">estimé</text>
  </svg>
  <p class="legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="cap">Données simulées · set.seed(2026) · d’après la simulation de l’annexe d’Arel-Bundock (2021)</p>
</div>

<style>
  .m13u { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 56vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .fleche { fill: none; stroke: var(--dk-encre); stroke-width: 5; }
  .pt-f { fill: var(--dk-encre); }
  .n rect { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 4; }
  .n text { font-size: 40px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .cadre { fill: none; stroke: var(--dk-accent); stroke-width: 8; opacity: 0; transition: opacity 0.4s; }
  .cadre.vu { opacity: 1; }
  .cadre.fuit { stroke-dasharray: 22 14; }
  .ctl { font-size: 24px; font-weight: 700; fill: var(--dk-accent); text-anchor: middle; opacity: 0; transition: opacity 0.4s; }
  .ctl.vu { opacity: 1; }
  .regle { stroke: var(--dk-encre); stroke-width: 3; }
  .t { font-size: 22px; fill: var(--dk-gris); }
  .vrai { stroke: #2f6db5; stroke-width: 5; }
  .eti-v { font-size: 22px; font-weight: 700; fill: #2f6db5; }
  .curseur { transition: transform 1.2s cubic-bezier(0.4, 0, 0.2, 1); }
  .curseur circle { fill: var(--dk-accent); }
  .eti-e { font-size: 30px; font-weight: 700; fill: var(--dk-accent); text-anchor: end; }
  .ttl { font-size: 24px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
  @media (prefers-reduced-motion: reduce) { .cadre, .ctl, .curseur { transition: none; } }
</style>
