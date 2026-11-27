<script>
  /**
   * Sélectionner sur une collision : le biais de publication (Arel-Bundock
   * 2021, ch. 9, figure 9.2, d'après McElreath). Chaque point est un article
   * soumis. La rigueur et l'intérêt n'ont aucun lien. La revue publie les
   * articles dont la rigueur et l'intérêt, ensemble, dépassent un seuil.
   *
   *   0  tous les articles soumis : la pente est nulle;
   *   1  la porte de la revue (une diagonale) balaie le nuage : les articles
   *      publiés restent en rouge, les autres pâlissent;
   *   2  la droite des articles publiés : −0,67. Parmi les articles publiés,
   *      plus un article est rigoureux, moins il est intéressant.
   *
   * Points (400 premières lignes) et pentes (100 000 lignes) : PUBLICATION
   * (outils/seance13_data.R, set.seed(2026)).
   */
  import { brancherTemps } from '../temps.js';
  import { PUBLICATION } from '$lib/data/seance13.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 2, lire: () => e, ecrire: (v) => (e = v) });
  });

  const G = 120, D = 1060, H = 30, B = 540;
  const px = (v) => G + ((v + 3.4) / 6.8) * (D - G);
  const py = (v) => B - ((v + 3.4) / 6.8) * (B - H);
  const v2 = (x) => (Math.abs(x) < 0.005 ? '0,00' : x.toFixed(2).replace('.', ',').replace('-', '−'));
  const pct = Math.round(PUBLICATION.part * 100);
  const S = PUBLICATION.seuil;
  const { tout, publies } = PUBLICATION;
  const droite = (m, x0, x1) => ({ x1: px(x0), y1: py(m.a + m.b * x0), x2: px(x1), y2: py(m.a + m.b * x1) });
  // la porte : rigueur + intérêt = seuil, de (S − 3,4 ; 3,4) à (3,4 ; S − 3,4)
  const PORTE = { x1: px(S - 3.4), y1: py(3.4), x2: px(3.4), y2: py(S - 3.4) };
  const LEG = [
    `Tous les articles soumis : aucun lien entre la rigueur et l’intérêt. Pente : ${v2(tout.b)}.`,
    `La revue publie les articles assez rigoureux et assez intéressants, ensemble : ${pct} % des articles.`,
    `Parmi les articles publiés, la pente vaut ${v2(publies.b)} : les plus rigoureux paraissent moins intéressants.`
  ];
</script>

<div class="visuel m13r" bind:this={hote}>
  <svg viewBox="0 0 1100 620" role="img" aria-label="400 articles simulés. Entre la rigueur et l’intérêt, la pente est nulle. La revue ne publie que le coin en haut à droite. Parmi les articles publiés, la pente devient négative : moins 0,67.">
    <!-- la zone publiée -->
    <polygon points="{PORTE.x1},{PORTE.y1} {PORTE.x2},{PORTE.y2} {px(3.4)},{py(3.4)}" class="zone" class:vu={e >= 1} />
    <line x1={G} y1={B} x2={D} y2={B} class="axe" />
    <line x1={G} y1={B} x2={G} y2={H} class="axe" />
    <text x={(G + D) / 2} y={B + 50} class="titre-axe">Rigueur →</text>
    <text x={G - 30} y={(H + B) / 2} class="titre-axe v" transform="rotate(-90 {G - 30} {(H + B) / 2})">Intérêt →</text>

    {#each PUBLICATION.points as p, i (i)}
      <circle cx={px(p.x)} cy={py(p.y)} r="6" class="pt" class:publie={e >= 1 && p.p} class:refuse={e >= 1 && !p.p} style="transition-delay: {e >= 1 ? Math.round(((p.x + p.y + 5) / 10) * 600) : 0}ms" />
    {/each}

    <line {...PORTE} class="porte" class:vu={e >= 1} />
    <text x={px(3.2)} y={py(3.1)} class="nom-zone" class:vu={e >= 1}>publiés</text>

    <line {...droite(tout, -3, 3)} class="droite" class:pale={e >= 2} />
    <text x={D - 6} y={py(tout.a + tout.b * 3) + 40} class="etiq" class:pale={e >= 2}>{v2(tout.b)}</text>
    <line {...droite(publies, -0.4, 3.2)} class="sel" class:vu={e >= 2} />
    <text x={G + 20} y={B - 24} class="etiq rouge gauche" class:vu={e >= 2}>pente des publiés&#8239;: {v2(publies.b)}</text>
  </svg>
  <p class="legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="cap">Données simulées · set.seed(2026) · 400 des 100 000 articles · pentes estimées sur les 100 000</p>
</div>

<style>
  .m13r { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 0.25em; }
  svg { width: 100%; max-width: 44em; height: auto; max-height: 52vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .axe { stroke: var(--dk-encre); stroke-width: 3; }
  .titre-axe { font-size: 30px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .zone { fill: color-mix(in srgb, var(--dk-accent) 9%, transparent); opacity: 0; transition: opacity 0.6s 0.4s; }
  .zone.vu { opacity: 1; }
  .pt { fill: var(--dk-gris-2); opacity: 0.85; transition: fill 0.4s, opacity 0.4s, r 0.4s; }
  .pt.publie { fill: var(--dk-accent); opacity: 1; }
  .pt.refuse { opacity: 0.18; r: 4; }
  .porte { stroke: var(--dk-accent); stroke-width: 6; stroke-dasharray: 18 8; opacity: 0; transition: opacity 0.4s; }
  .porte.vu { opacity: 1; }
  .nom-zone { font-size: 28px; font-weight: 700; fill: var(--dk-accent); text-anchor: end; opacity: 0; transition: opacity 0.4s 0.8s; }
  .nom-zone.vu { opacity: 1; }
  .droite { stroke: var(--dk-encre); stroke-width: 6; transition: opacity 0.4s; }
  .droite.pale, .etiq.pale { opacity: 0.2; }
  .sel { stroke: var(--dk-accent); stroke-width: 8; opacity: 0; transition: opacity 0.5s 0.3s; }
  .sel.vu { opacity: 1; }
  .etiq { font-size: 30px; font-weight: 700; fill: var(--dk-encre); text-anchor: end; transition: opacity 0.4s; }
  .etiq.rouge { fill: var(--dk-accent); opacity: 0; font-size: 26px; }
  .etiq.gauche { text-anchor: start; }
  .etiq.rouge.vu { opacity: 1; }
  .legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
  @media (prefers-reduced-motion: reduce) { .pt, .porte, .zone, .droite, .sel, .etiq, .nom-zone { transition: none; } }
</style>
