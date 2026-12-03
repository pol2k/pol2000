<script>
  /**
   * Choisir ses cas selon Y ou selon X (demande du professeur, 3 décembre),
   * après l'étude de Pape. Les vrais cas : les 58 occupations par des
   * démocraties de Pape (2005), Dying to Win, annexe II, dont 9 avec une
   * campagne d'attentats-suicides. Le libellé de Y est le terme de Pape,
   * choisi par le professeur (« attentat terroriste » serait faux : plusieurs
   * des 49 autres occupations ont connu d'autres attentats).
   *
   *   0  la carte du monde et le GOA X → Y
   *   1  « Si je choisis les cas selon Y » : une flèche vers Y
   *   2  « j'obtiens ces cas » : les 9 occupations où ont eu lieu les
   *      18 campagnes (301 attentats en campagne sur 315, 1980 à 2003, introduction du livre)
   *   3  le lien paraît très fort (la flèche X → Y s'épaissit)
   *   4  « Si je choisis les cas selon X » : une flèche vers X
   *   5  « j'obtiens beaucoup plus de cas » : les 58 occupations
   *   6  le lien est beaucoup plus faible (la flèche s'amincit)
   *
   * Positions approximatives, écartées pour ne pas se recouvrir :
   * outils/seance13_carte.mjs.
   */
  import { brancherTemps } from '../temps.js';
  import { TERRE, CAS, L, H } from '$lib/data/seance13_carte.js';

  const N = ' ';
  const LIGNES = [
    '',
    'Si je choisis les cas selon Y…',
    '…j’obtiens ces cas.',
    'Le lien entre X et Y paraît très fort.',
    'Si je choisis les cas selon X…',
    '…j’obtiens beaucoup plus de cas.',
    'Le lien entre X et Y est beaucoup plus faible.'
  ];
  const AVEC = CAS.filter((c) => c[2]);
  const SANS = CAS.filter((c) => !c[2]);

  // La carte : 1000 × 470, placée sous le GOA.
  const CX = 300, CY = 215;
  // Le GOA.
  const XX = 520, YX = 1080, GY = 78, B = 84;

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: LIGNES.length - 1, lire: () => e, ecrire: (v) => (e = v) });
  });

  const epais = $derived(e >= 6 ? 2.5 : e >= 3 ? 16 : 5);
</script>

<div class="visuel c13sel" bind:this={hote}>
  <svg viewBox="0 0 1600 760" role="img" aria-label="Choisir ses cas selon Y ou selon X : les 58 occupations par des démocraties de Pape (2005).">
    <!-- La carte -->
    <g transform="translate({CX} {CY})">
      <path d={TERRE} class="terre" />
      {#each SANS as c, i (i)}
        <circle cx={c[0]} cy={c[1]} r="8" class="cas sans" class:vu={e >= 5} style="transition-delay: {e >= 5 ? i * 25 : 0}ms"><title>{c[3]}</title></circle>
      {/each}
      {#each AVEC as c, i (i)}
        <circle cx={c[0]} cy={c[1]} r="10" class="cas avec" class:vu={e >= 2} style="transition-delay: {e === 2 ? i * 90 : 0}ms"><title>{c[3]}</title></circle>
      {/each}
    </g>

    <!-- Le compte, à droite de la carte -->
    <g class="compte" class:vu={e >= 2}>
      <text x="1335" y="420" class="c-n">{e >= 5 ? CAS.length : AVEC.length} occupations</text>
      {#if e >= 5}
        <text x="1335" y="462" class="c-t">{AVEC.length} avec une campagne</text>
      {:else}
        <text x="1335" y="462" class="c-t">18 campagnes,</text>
        <text x="1335" y="496" class="c-t">301 attentats</text>
      {/if}
    </g>

    <!-- La légende et la mention -->
    <g class="leg" class:vu={e >= 2}>
      <circle cx="318" cy="712" r="10" class="cas avec vu" />
      <text x="338" y="720">campagne d’attentats-suicides</text>
      <g class:cache={e < 5} class="leg-sans">
        <circle cx="788" cy="712" r="8" class="cas sans vu" />
        <text x="808" y="720">occupation sans campagne</text>
      </g>
    </g>
    <text x="1335" y="706" class="fictif">Pape (2005), annexe II</text>
    <text x="1335" y="734" class="fictif">1980 à 2003</text>

    <!-- Le GOA -->
    <line x1={XX + B / 2 + 6} y1={GY} x2={YX - B / 2 - 30} y2={GY} class="lien" class:fort={e >= 3 && e < 6} style="stroke-width: {epais}" />
    <path d="M {YX - B / 2 - 34} {GY - 17} L {YX - B / 2 - 6} {GY} L {YX - B / 2 - 34} {GY + 17} Z" class="tete" class:fort={e >= 3 && e < 6} />
    <text x={(XX + YX) / 2 - 12} y={GY - 26} class="lien-t" class:vu={e >= 3} class:faible={e >= 6}>{e >= 6 ? 'lien faible' : 'lien très fort'}</text>

    <rect x={XX - B / 2} y={GY - B / 2} width={B} height={B} class="noeud" class:choisi={e === 4 || e === 5} />
    <text x={XX} y={GY + 16} class="lettre">X</text>
    <text x={XX} y={GY + B / 2 + 40} class="nom">Occupation par une démocratie</text>

    <rect x={YX - B / 2} y={GY - B / 2} width={B} height={B} class="noeud" class:choisi={e === 1 || e === 2} />
    <text x={YX} y={GY + 16} class="lettre">Y</text>
    <text x={YX} y={GY + B / 2 + 40} class="nom">Campagne d’attentats-suicides</text>

    <!-- Les flèches « je choisis selon… » -->
    <g class="pointe" class:vu={e === 1 || e === 2}>
      <text x={YX + B / 2 + 90} y={GY + 10}>je choisis selon Y</text>
      <path d="M {YX + B / 2 + 78} {GY} L {YX + B / 2 + 14} {GY} M {YX + B / 2 + 30} {GY - 12} L {YX + B / 2 + 14} {GY} L {YX + B / 2 + 30} {GY + 12}" />
    </g>
    <g class="pointe" class:vu={e === 4 || e === 5}>
      <text x={XX - B / 2 - 90} y={GY + 10} class="fin">je choisis selon X</text>
      <path d="M {XX - B / 2 - 78} {GY} L {XX - B / 2 - 14} {GY} M {XX - B / 2 - 30} {GY - 12} L {XX - B / 2 - 14} {GY} L {XX - B / 2 - 30} {GY + 12}" />
    </g>
  </svg>

  <div class="ligne">
    {#key e}<p>{LIGNES[e]}</p>{/key}
  </div>
</div>

<style>
  .c13sel { width: 100%; display: flex; flex-direction: column; align-items: center; }
  svg { width: 100%; height: auto; max-height: 68vh; overflow: visible; }
  .terre { fill: #e6e6e0; stroke: #b9b9b2; stroke-width: 1.2; }

  .cas { transform-box: fill-box; transform-origin: center; transform: scale(0); opacity: 0;
    transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s; }
  .cas.vu { transform: scale(1); opacity: 1; }
  .avec { fill: var(--dk-accent); stroke: var(--dk-fond); stroke-width: 2; }
  .sans { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 3; }

  .compte, .leg, .lien-t, .pointe { opacity: 0; transition: opacity 0.5s; }
  .compte.vu, .leg.vu, .lien-t.vu, .pointe.vu { opacity: 1; }
  .leg-sans { transition: opacity 0.5s; }
  .leg-sans.cache { opacity: 0; }
  .c-n { font-size: 40px; font-weight: 700; fill: var(--dk-encre); }
  .c-t { font-size: 24px; fill: var(--dk-gris); }
  .leg text { font-size: 24px; fill: var(--dk-encre); }
  .fictif { font-size: 22px; fill: var(--dk-gris); }

  .noeud { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 4; transition: stroke 0.4s, stroke-width 0.4s; }
  .noeud.choisi { stroke: var(--dk-accent); stroke-width: 7; }
  .lettre { font-size: 46px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .nom { font-size: 27px; font-weight: 600; text-anchor: middle; fill: var(--dk-encre); }

  .lien { stroke: var(--dk-encre); transition: stroke-width 0.9s cubic-bezier(0.65, 0, 0.35, 1), stroke 0.6s; }
  .tete { fill: var(--dk-encre); transition: fill 0.6s; }
  .lien.fort { stroke: var(--dk-accent); }
  .tete.fort { fill: var(--dk-accent); }
  .lien-t { font-size: 26px; font-weight: 700; text-anchor: middle; fill: var(--dk-accent); }

  .lien-t.faible { fill: var(--dk-gris); }
  .pointe text { font-size: 26px; font-weight: 700; fill: var(--dk-accent); }
  .pointe text.fin { text-anchor: end; }
  .pointe path { fill: none; stroke: var(--dk-accent); stroke-width: 4; stroke-linecap: square; }

  .ligne { min-height: 2.2em; display: grid; place-items: center; }
  .ligne p { grid-area: 1 / 1; margin: 0; font-size: 1.15em; font-weight: 700; animation: c13sel-entre 0.5s ease-out both; }
  @keyframes c13sel-entre { from { opacity: 0; transform: translateY(0.4em); } to { opacity: 1; transform: none; } }
</style>
