<script>
  /**
   * Contre la simultanéité, dans votre travail : le CES 2025 interroge les
   * mêmes personnes deux fois. Vague 1 (cps25_) pendant la campagne, du
   * 24 mars au 27 avril 2025 (20 180 personnes); élection le 28 avril;
   * vague 2 (pes25_) du 29 avril au 13 mai (14 075 des mêmes personnes).
   * Vérifié sur le fichier le 21 octobre 2026 (bd memory ces-2025-two-waves).
   *
   *   0  les deux vagues;  1  X dans la vague 1, Y dans la vague 2;
   *   2  la limite.
   */
  import { brancherTemps } from '../temps.js';

  const LEG = [
    'Le CES 2025 interroge les mêmes personnes deux fois : pendant la campagne, puis après l’élection.',
    'Prenez X dans la première vague et Y dans la deuxième. Y, mesuré après, n’a pas pu causer X, mesuré avant.',
    'Ce n’est pas parfait : l’intérêt qu’on avait avant la campagne a pu agir sur X. Mais c’est mieux que de tout mesurer le même jour.'
  ];

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: LEG.length - 1, lire: () => e, ecrire: (v) => (e = v) });
  });

  // Du 20 mars au 17 mai 2025 : un jour = 21 px.
  const J = (m, d) => 60 + ((m === 3 ? d - 20 : m === 4 ? 11 + d : 41 + d) * 21);
</script>

<div class="visuel c13v" bind:this={hote}>
  <svg viewBox="0 0 1400 440" role="img" aria-label={LEG.join(' ')}>
    <line x1="60" y1="250" x2="1340" y2="250" class="c13v-axe" />
    {#each [[3, 24, '24 mars'], [4, 27, '27 avr.'], [5, 13, '13 mai']] as [m, d, l] (l)}
      <line x1={J(m, d)} y1="242" x2={J(m, d)} y2="258" class="c13v-axe" />
      <text x={J(m, d)} y="288" class="c13v-date">{l}</text>
    {/each}

    <rect x={J(3, 24)} y="134" width={J(4, 27) - J(3, 24)} height="104" class="c13v-v1" />
    <text x={(J(3, 24) + J(4, 27)) / 2} y="168" class="c13v-vt">Vague 1 · pendant la campagne</text>
    <text x={(J(3, 24) + J(4, 27)) / 2} y="198" class="c13v-vs">20 180 personnes</text>
    <text x={(J(3, 24) + J(4, 27)) / 2} y="224" class="c13v-vs">variables cps25_…</text>

    <line x1={J(4, 28)} y1="104" x2={J(4, 28)} y2="260" class="c13v-elec" />
    <text x={J(4, 28)} y="90" class="c13v-et">élection, 28 avril</text>

    <rect x={J(4, 29)} y="134" width={J(5, 13) - J(4, 29)} height="104" class="c13v-v2" />
    <text x={(J(4, 29) + J(5, 13)) / 2} y="168" class="c13v-vt">Vague 2 · après</text>
    <text x={(J(4, 29) + J(5, 13)) / 2} y="198" class="c13v-vs">14 075 des mêmes</text>
    <text x={(J(4, 29) + J(5, 13)) / 2} y="224" class="c13v-vs">variables pes25_…</text>

    <g class="c13v-app" class:c13v-vu={e >= 1}>
      <text x={(J(3, 24) + J(4, 27)) / 2} y="360" class="c13v-xy">X ici</text>
      <text x={(J(4, 29) + J(5, 13)) / 2} y="360" class="c13v-xy">Y ici</text>
      <path d={`M ${(J(3, 24) + J(4, 27)) / 2 + 80} 350 L ${(J(4, 29) + J(5, 13)) / 2 - 80} 350`} class="c13v-fl" marker-end="url(#c13v-fr)" />
    </g>
    <defs><marker id="c13v-fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="c13v-pointe" /></marker></defs>
  </svg>
  <p class="c13v-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="c13v-cap">Étude électorale canadienne 2025, deux vagues · Arel-Bundock (2021), chapitre 11</p>
</div>

<style>
  .c13v { width: 100%; display: flex; flex-direction: column; gap: 0.3em; }
  svg { width: 100%; height: auto; max-height: 54vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .c13v-axe { stroke: var(--dk-encre); stroke-width: 2; }
  .c13v-date { font-size: 20px; text-anchor: middle; fill: var(--dk-gris); }
  .c13v-v1 { fill: var(--dk-fond-2); stroke: var(--dk-encre); stroke-width: 3; }
  .c13v-v2 { fill: var(--dk-fond-2); stroke: var(--dk-accent); stroke-width: 3; }
  .c13v-vt { font-size: 24px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .c13v-vs { font-size: 19px; text-anchor: middle; fill: var(--dk-gris); }
  .c13v-elec { stroke: var(--dk-accent); stroke-width: 4; stroke-dasharray: 8 6; }
  .c13v-et { font-size: 22px; font-weight: 700; text-anchor: middle; fill: var(--dk-accent); }
  .c13v-xy { font-size: 34px; font-weight: 700; text-anchor: middle; fill: var(--dk-accent); }
  .c13v-fl { stroke: var(--dk-accent); stroke-width: 4; fill: none; }
  .c13v-pointe { fill: var(--dk-accent); }
  .c13v-app { opacity: 0; transition: opacity 0.5s; }
  .c13v-app.c13v-vu { opacity: 1; }
  .c13v-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; min-height: 2.6em; }
  .c13v-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13v-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
</style>
