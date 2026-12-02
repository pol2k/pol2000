<script>
  /**
   * Les doubles différences, sur nos propres données : la satisfaction
   * envers la démocratie (0 à 1), Étude électorale canadienne 2025, les
   * mêmes personnes avant et après l'élection du 28 avril. « Gagnants » :
   * vote libéral (le parti qui a gagné); « perdants » : vote pour un autre
   * parti. C'est l'analyse de la séance 8 (Blais et Gélineau 2007).
   * Arel-Bundock (2021), p. 235-238.
   *
   *   0  les deux points « avant » : les futurs gagnants sont déjà plus
   *      satisfaits (écart de départ);
   *   1  les points « après » et les deux lignes : les gagnants montent,
   *      les perdants descendent;
   *   2  l'écart naïf après l'élection, en crochet : il mélange l'effet de
   *      gagner et l'écart de départ;
   *   3  le contrefactuel, en pointillé : les gagnants s'ils avaient suivi
   *      la même pente que les perdants;
   *   4  la double différence, crochet rouge entre le vrai point et le
   *      contrefactuel : environ 0,07;
   *   5  ce qu'il faut croire : sans traitement, les deux groupes auraient
   *      évolué en parallèle.
   *
   * Tous les nombres viennent de DD (outils/seance13c_data.R).
   */
  import { brancherTemps } from '../temps.js';
  import { DD } from '$lib/data/seance13c.js';

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: 5, lire: () => e, ecrire: (v) => (e = v) });
  });

  const fr = (v, d) => v.toLocaleString('fr-CA', { minimumFractionDigits: d, maximumFractionDigits: d });

  const LEG = [
    'Avant l’élection, les futurs gagnants sont déjà plus satisfaits.',
    'Après : les gagnants montent, les perdants descendent.',
    'Comparer seulement après ? On mélange l’effet de gagner et l’écart de départ.',
    'Sans victoire, les gagnants auraient suivi la même pente que les perdants.',
    `La double différence : environ ${fr(DD.dd, 2)} sur une échelle de 0 à 1.`,
    'Ce qu’il faut croire : sans traitement, les deux groupes auraient évolué en parallèle.'
  ];

  // Échelle : 0,4 à 0,8.
  const XA = 420;
  const XP = 900;
  const Y = (v) => 540 - (v - 0.4) * 1200;
  const TICKS = [0.4, 0.5, 0.6, 0.7, 0.8];

  const GA = Y(DD.gagnants.avant);
  const GP = Y(DD.gagnants.apres);
  const PA = Y(DD.perdants.avant);
  const PP = Y(DD.perdants.apres);
  const CF = Y(DD.contrefactuel);

  // Les crochets.
  const XB = 1205;
  const XBA = 350;
</script>

{#snippet crochet(x, y1, y2, rouge = false, sens = 1)}
  <path d="M {x - 14 * sens} {y1} L {x} {y1} L {x} {y2} L {x - 14 * sens} {y2}" class="c13d-cr" class:c13d-rouge={rouge} />
{/snippet}

<div class="visuel c13d" bind:this={hote}>
  <svg viewBox="0 0 1400 620" role="img" aria-label="Satisfaction envers la démocratie, de 0 à 1, Étude électorale canadienne 2025, les mêmes personnes avant et après l’élection. Les gagnants passent de {fr(DD.gagnants.avant, 3)} à {fr(DD.gagnants.apres, 3)}; les perdants, de {fr(DD.perdants.avant, 3)} à {fr(DD.perdants.apres, 3)}. Sans victoire, les gagnants auraient suivi la pente des perdants et seraient à {fr(DD.contrefactuel, 3)}. La double différence est d’environ {fr(DD.dd, 2)}.">
    <text x="60" y="34" class="c13d-titre-axe">satisfaction envers la démocratie, de 0 à 1</text>
    {#each TICKS as t (t)}
      <line x1="140" y1={Y(t)} x2="1140" y2={Y(t)} class="c13d-grille" />
      <text x="126" y={Y(t) + 7} class="c13d-tick">{fr(t, 1)}</text>
    {/each}
    <line x1="660" y1="70" x2="660" y2="540" class="c13d-elect" />
    <text x={XA} y="580" class="c13d-x">avant l’élection</text>
    <text x="660" y="580" class="c13d-x c13d-gris">28 avril</text>
    <text x={XP} y="580" class="c13d-x">après l’élection</text>

    <!-- 0 : l'écart de départ -->
    <g class="c13d-el" class:c13d-vu={e === 0 || e === 2}>
      {@render crochet(XBA, GA, PA, false, -1)}
      <text x={XBA - 22} y={(GA + PA) / 2 - 4} class="c13d-cr-v c13d-fin">{fr(DD.ecart_avant, 3)}</text>
      <text x={XBA - 22} y={(GA + PA) / 2 + 24} class="c13d-cr-t c13d-fin">écart avant</text>
    </g>

    <!-- 1 : les lignes -->
    <g class="c13d-el" class:c13d-vu={e >= 1}>
      <line x1={XA} y1={GA} x2={XP} y2={GP} class="c13d-l c13d-lg" />
      <line x1={XA} y1={PA} x2={XP} y2={PP} class="c13d-l c13d-lp" />
    </g>

    <!-- 3 : le contrefactuel -->
    <g class="c13d-el" class:c13d-vu={e >= 3}>
      <line x1={XA} y1={GA} x2={XP} y2={CF} class="c13d-cf" />
      <circle cx={XP} cy={CF} r="11" class="c13d-cf-pt" />
      <text x={XP + 25} y={CF + 8} class="c13d-val c13d-gris">{fr(DD.contrefactuel, 3)} sans victoire</text>
    </g>

    <!-- les points avant -->
    <circle cx={XA} cy={GA} r="13" class="c13d-pt c13d-g" />
    <circle cx={XA} cy={PA} r="13" class="c13d-pt c13d-p" />
    <text x={XA} y={GA - 24} class="c13d-val c13d-mil">{fr(DD.gagnants.avant, 3)}</text>
    <text x={XA} y={PA + 44} class="c13d-val c13d-mil c13d-gris">{fr(DD.perdants.avant, 3)}</text>
    <text x={XA - 46} y={GA - 24} class="c13d-nom c13d-fin">gagnants</text>
    <text x={XA - 46} y={PA + 44} class="c13d-nom c13d-fin c13d-gris">perdants</text>

    <!-- 1 : les points après -->
    <g class="c13d-el" class:c13d-vu={e >= 1}>
      <circle cx={XP} cy={GP} r="13" class="c13d-pt c13d-g" />
      <circle cx={XP} cy={PP} r="13" class="c13d-pt c13d-p" />
      <text x={XP + 25} y={GP + 8} class="c13d-val">{fr(DD.gagnants.apres, 3)} gagnants</text>
      <text x={XP + 25} y={PP + 8} class="c13d-val c13d-gris">{fr(DD.perdants.apres, 3)} perdants</text>
    </g>

    <!-- 2 : l'écart naïf après -->
    <g class="c13d-el" class:c13d-vu={e === 2}>
      {@render crochet(XB, GP, PP)}
      <text x={XB + 18} y={(GP + PP) / 2 - 4} class="c13d-cr-v">{fr(DD.ecart_apres, 3)}</text>
      <text x={XB + 18} y={(GP + PP) / 2 + 24} class="c13d-cr-t">écart après</text>
    </g>

    <!-- 4 : la double différence -->
    <g class="c13d-el" class:c13d-vu={e >= 4}>
      {@render crochet(XB, GP, CF, true)}
      <text x={XB + 18} y={(GP + CF) / 2 + 10} class="c13d-dd">≈ {fr(DD.dd, 2)}</text>
    </g>
  </svg>
  <p class="c13d-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="c13d-cap">Étude électorale canadienne 2025, mêmes personnes avant et après l’élection (séance 8) · Arel-Bundock (2021), p. 235-238</p>
</div>

<style>
  .c13d { width: 100%; display: flex; flex-direction: column; gap: 0.25em; }
  svg { width: 100%; height: auto; max-height: 60vh; overflow: visible; }
  text { font-family: var(--dk-mono); }

  .c13d-titre-axe { font-size: 22px; font-weight: 700; fill: var(--dk-encre); }
  .c13d-grille { stroke: var(--dk-filet); stroke-width: 2; }
  .c13d-tick { font-size: 20px; fill: var(--dk-gris); text-anchor: end; }
  .c13d-elect { stroke: var(--dk-gris-2); stroke-width: 2; stroke-dasharray: 8 8; }
  .c13d-x { font-size: 22px; font-weight: 600; fill: var(--dk-encre); text-anchor: middle; }
  .c13d-gris { fill: var(--dk-gris); }

  .c13d-el { opacity: 0; transition: opacity 0.45s; }
  .c13d-el.c13d-vu { opacity: 1; }

  .c13d-pt { stroke: var(--dk-fond); stroke-width: 3; }
  .c13d-g { fill: var(--dk-encre); }
  .c13d-p { fill: var(--dk-gris); }
  .c13d-l { stroke-width: 5; stroke-linecap: round; }
  .c13d-lg { stroke: var(--dk-encre); }
  .c13d-lp { stroke: var(--dk-gris); }
  .c13d-cf { stroke: var(--dk-encre); stroke-width: 4; stroke-dasharray: 14 10; }
  .c13d-cf-pt { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 4; }

  .c13d-val { font-size: 22px; font-weight: 700; fill: var(--dk-encre); }
  .c13d-val.c13d-gris { fill: var(--dk-gris); }
  .c13d-mil { text-anchor: middle; }
  .c13d-fin { text-anchor: end; }
  .c13d-nom { font-size: 22px; font-weight: 600; fill: var(--dk-encre); }
  .c13d-nom.c13d-gris { fill: var(--dk-gris); }

  .c13d-cr { fill: none; stroke: var(--dk-encre); stroke-width: 3; }
  .c13d-cr.c13d-rouge { stroke: var(--dk-accent); stroke-width: 4; }
  .c13d-cr-v { font-size: 26px; font-weight: 700; fill: var(--dk-encre); }
  .c13d-cr-t { font-size: 20px; fill: var(--dk-gris); }
  .c13d-dd { font-size: 30px; font-weight: 700; fill: var(--dk-accent); }

  .c13d-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; }
  .c13d-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13d-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }

  @media (prefers-reduced-motion: reduce) {
    .c13d-el { transition: none; }
  }
</style>
