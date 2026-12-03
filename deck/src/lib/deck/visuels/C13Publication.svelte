<script>
  /**
   * Le biais de publication : la figure 1 d'Arel-Bundock et al. (2022, p. 7),
   * sans les pointillés rouges des seuils (ils cachaient les pics, demande du
   * professeur, 3 décembre), avec deux flèches vers les pics juste au-dessus
   * des seuils de 5 % et de 1 %. Image : brouillons/img/s13-pub-fig.png,
   * découpée dans s13-ab-p5.png, les pixels rouges remplacés par ceux de la
   * même colonne. Pics : x 303 (|z| = 1,96) et x 357 (|z| = 2,58), en pixels
   * de l'image (1040 × 710).
   *
   *   0  la figure        1  les flèches vers les pics        2  la leçon
   */
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';
  import { brancherTemps } from '../temps.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 2, lire: () => e, ecrire: (v) => (e = v) });
  });
</script>

<div class="visuel c13p" bind:this={hote}>
  <div class="c13p-vue">
    <div class="c13p-fig">
      <img src="{base}/img/s13-pub-fig.png" alt="Arel-Bundock et al. (2022), figure 1 : la distribution de 16 649 statistiques z publiées" />
      <svg viewBox="0 0 1040 710" aria-hidden="true">
        <g class="fl" class:vu={e >= 1}>
          <path d="M 455 70 L 318 136" class="trait" />
          <path d="M 330 118 L 312 139 L 338 141" class="tete" />
          <text x="463" y="78">seuil de 5 %</text>
        </g>
        <g class="fl fl2" class:vu={e >= 1}>
          <path d="M 505 160 L 370 214" class="trait" />
          <path d="M 381 197 L 364 217 L 390 219" class="tete" />
          <text x="513" y="168">seuil de 1 %</text>
        </g>
      </svg>
    </div>
    <div class="c13p-note">
      {#key e}
        <div class="c13p-carte" in:fly={{ y: 14, delay: 250, duration: 450 }}>
          {#if e === 0}
            <span class="c13p-eti">Arel-Bundock et al. (2022), figure 1</span>
            <p class="c13p-grand">16 649 résultats publiés en science politique</p>
            <p class="c13p-gris">Plus on va à droite, plus le résultat est significatif.</p>
          {:else if e === 1}
            <span class="c13p-eti">Ce qu’on voit</span>
            <p class="c13p-grand">Un pic juste au-dessus des seuils de 5 % et de 1 %</p>
            <p class="c13p-gris">Sans sélection, la courbe descendrait en douceur.</p>
          {:else}
            <span class="c13p-eti">Le biais de publication</span>
            <p class="c13p-grand">Les résultats non significatifs sont moins souvent publiés</p>
            <p class="c13p-gris">Un biais de sélection : les revues retiennent surtout les résultats significatifs. Dans votre travail, rapportez aussi les résultats non significatifs. Arel-Bundock (2021), p. 160-161.</p>
          {/if}
        </div>
      {/key}
    </div>
  </div>
  <p class="c13p-src">Arel-Bundock, Briggs, Doucouliagos, Mendoza Aviña et Stanley (2022), I4R Discussion Paper no 6, figure 1, p. 7 · lignes des seuils retirées, flèches ajoutées</p>
</div>

<style>
:global(.diapo-in:has(> .c13p)) { max-width: none; padding-bottom: 2.4em; justify-content: stretch; }

  .c13p { flex: 1 1 auto; min-height: 0; display: grid; grid-template-rows: minmax(0, 1fr) auto; gap: 0.3em; margin-top: 0.4em; }
  .c13p-vue { position: relative; min-height: 0; display: grid; grid-template-columns: 60% 1fr; gap: 3%; align-items: center; padding: 0 5.5% 0 2.5%; border-top: 2px solid var(--dk-filet); border-bottom: 2px solid var(--dk-filet); background: var(--dk-fond-2); }
  .c13p-fig { position: relative; background: white; border: 2px solid var(--dk-filet); padding: 2%; max-height: 100%; }
  .c13p-fig img { display: block; width: 100%; height: auto; }
  .c13p-fig svg { position: absolute; inset: 2%; width: 96%; height: auto; overflow: visible; }
  .c13p-note { display: flex; align-items: center; }
  .c13p-carte { width: 100%; background: var(--dk-fond); border: 2px solid var(--dk-encre); border-left: 8px solid var(--dk-accent); padding: 0.9em 1.1em; display: flex; flex-direction: column; gap: 0.5em; }
  .c13p-eti { font-size: 0.62em; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; color: var(--dk-gris); }
  .c13p-grand { margin: 0; font-size: 1.35em; font-weight: 700; line-height: 1.3; }
  .c13p-gris { margin: 0; font-size: 0.9em; color: var(--dk-gris); line-height: 1.4; }
  .c13p-src { margin: 0; font-size: 0.6em; color: var(--dk-gris); }

  .fl { opacity: 0; transition: opacity 0.3s; }
  .fl.vu { opacity: 1; }
  .fl .trait { fill: none; stroke: var(--dk-accent); stroke-width: 6; stroke-linecap: round; stroke-dasharray: 200; stroke-dashoffset: 200; }
  .fl.vu .trait { animation: c13p-trace 0.6s 0.2s ease-out forwards; }
  .fl2.vu .trait { animation-delay: 0.7s; }
  .fl .tete { fill: none; stroke: var(--dk-accent); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; opacity: 0; }
  .fl.vu .tete { animation: c13p-voir 0.2s 0.75s forwards; }
  .fl2.vu .tete { animation-delay: 1.25s; }
  .fl text { font-family: var(--dk-mono); font-size: 30px; font-weight: 700; fill: var(--dk-accent); opacity: 0; }
  .fl.vu text { animation: c13p-voir 0.3s 0.75s forwards; }
  .fl2.vu text { animation-delay: 1.25s; }
  @keyframes c13p-trace { to { stroke-dashoffset: 0; } }
  @keyframes c13p-voir { to { opacity: 1; } }
</style>
