<script>
  /**
   * La session sur une ligne du temps: quatorze séances, trois parties, la
   * semaine de lecture. Un clic avance d'une séance: la ligne rouge s'étire
   * jusqu'à elle, son nœud grossit, et la fiche en dessous change — numéro,
   * date, titre, une phrase, le glyphe. Temps 0: la vue d'ensemble. Dates
   * et titres du plan de cours A26.
   */
  import { brancherTemps } from '../temps.js';
  import Glyphe from './Glyphe.svelte';
  import { EVALUATIONS } from '$lib/data/cours.js';
  // ici = numéro de la séance en cours. Au temps 0, la ligne s'arrête à
  // cette séance, une flèche « vous êtes ici » la désigne et sa fiche est
  // affichée, au lieu de la vue d’ensemble de la séance 1. La diapo ne se
  // feuillette alors plus : les flèches rendent la main au deck.
  let { ici = 0 } = $props();
  const S = [
    { n: 1, d: 'jeudi 3 septembre', c: '3 sept', p: 1, t: 'Introduction et les éléments fondamentaux de la recherche', q: "Une question, les mots pour la poser, et ce qu'il faut installer." },
    { n: 2, d: 'jeudi 10 septembre', c: '10 sept', p: 1, t: 'Introduction à R et à Positron', q: 'R à partir de zéro.', note: "Apportez l'ordinateur, installé." },
    { n: 3, d: 'jeudi 17 septembre', c: '17 sept', p: 1, t: 'Les statistiques descriptives et la visualisation des données', q: "C'est quoi, la science ? Puis décrire une variable : sa forme, son centre, sa dispersion. Et la dessiner." },
    { n: 4, d: 'jeudi 24 septembre', c: '24 sept', p: 1, t: 'Préparer ses données avec R', q: 'Lire un codebook, recoder, gérer les valeurs manquantes.', note: "L'examen 1 ouvre aujourd'hui." },
    { n: 5, d: 'jeudi 1er octobre', c: '1 oct', p: 1, t: "L'inférence statistique", q: 'Ce que je vois dans un échantillon, puis-je le dire de toute la population ?', note: 'Examen 1 à remettre dimanche 4 octobre.' },
    { n: 6, d: 'jeudi 8 octobre', c: '8 oct', p: 0, t: 'Rencontres individuelles', q: 'Pas de cours magistral : on se voit, un.e à la fois, avec les auxiliaires et le tuteur.' },
    { n: 7, d: 'jeudi 15 octobre', c: '15 oct', p: 2, t: 'La régression linéaire simple', q: 'Une droite qui résume une relation entre deux variables, et comment l’interpréter.' },
    { n: 8, g: 9, d: 'jeudi 22 octobre', c: '22 oct', p: 2, t: 'La régression linéaire multiple', q: 'Plusieurs variables explicatives à la fois.', note: 'Travail de mi-session à remettre mercredi 28 octobre.' },
    { n: 9, g: 10, d: 'jeudi 5 novembre', c: '5 nov', p: 2, t: "Les variables latentes", q: 'Mesurer un concept latent et introduction aux grands modèles de langue.' },
    { n: 10, g: 12, d: 'jeudi 12 novembre', c: '12 nov', p: 3, t: "Le problème fondamental de l'inférence causale", q: 'On ne voit jamais les deux mondes à la fois. Tout part de là.', note: 'Examen 2 en classe, de 17h20 à 18h20, après le cours. Grève annoncée : s’il y a piquetage, le cours et l’examen pourraient être reportés. Surveillez votre courriel.' },
    { n: 11, d: 'jeudi 19 novembre', c: '19 nov', p: 3, t: 'Les graphes orientés acycliques (GOA)', q: 'Dessiner ses hypothèses causales. Décider quoi contrôler, ou pas.' },
    { n: 12, g: 6, d: 'jeudi 26 novembre', c: '26 nov', p: 0, t: 'Rencontres individuelles', q: "Pas de cours : on revient sur l'examen 2 et on avance votre travail final, un.e à la fois." },
    { n: 13, d: 'jeudi 3 décembre', c: '3 déc', p: 3, t: 'Les biais', q: "Variable omise, sélection, mesure, simultanéité : ce qui fausse une régression. Puis un atelier pour le travail final." },
    { n: 14, d: 'jeudi 10 décembre', c: '10 déc', p: 3, t: 'Examen 3', q: "Pas de cours. Seulement l’examen 3, en classe.", note: 'Examen 3 en classe, de 15h30 à 16h30 · travail final vendredi 18 décembre.' }
  ];
  const PARTIES = ['', 'Concepts de base', 'Régression', 'Inférence causale'];
  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote || ici > 0) return;
    e = 0;
    return brancherTemps(hote, { total: 14, lire: () => e, ecrire: (v) => (e = v) });
  });
  // géométrie: 15 cases (la semaine de lecture entre 8 et 9)
  const W = 1200, X0 = 40, X1 = W - 40;
  // 15 cases de séances, plus une case et quart pour la remise du travail
  // final (vendredi 18 décembre), après la dernière séance.
  const NS = 16;
  const slot = (i) => (i >= 8 ? i + 1 : i);                 // index de case, 0..14
  const x = (i) => X0 + (slot(i) / NS) * (X1 - X0);
  const xLecture = X0 + (8 / NS) * (X1 - X0);
  // Une date quelconque, en cases fractionnaires depuis le jeudi 3 septembre.
  const J0 = new Date('2026-09-03T12:00:00');
  const xDate = (iso) => X0 + ((new Date(iso + 'T12:00:00') - J0) / 864e5 / 7 / NS) * (X1 - X0);
  // Les évaluations (cours.js) : une rangée sous les parties. Les étiquettes
  // alternent sur deux lignes pour ne pas se chevaucher.
  const jour = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('fr-CA', { day: 'numeric', month: 'short' }).replace('.', '');
  // Même date, même étiquette (travail final et Datacamp 2); deux étiquettes
  // à moins de 110 px l'une de l'autre vont sur des lignes différentes.
  const EVALS = (() => {
    const g = [];
    for (const v of EVALUATIONS) {
      const d = g.find((e) => e.date === v.date);
      if (d) { d.items.push(v); continue; }
      g.push({ date: v.date, x: xDate(v.date), xo: v.ouvre ? xDate(v.ouvre) : null, groupe: v.groupe, items: [v], rang: 0 });
    }
    for (let i = 1; i < g.length; i++) g[i].rang = g[i].x - g[i - 1].x < 110 ? 1 - g[i - 1].rang : 0;
    return g.map((e) => ({ ...e, nom: e.items.map((v) => `${v.court} · ${v.poids} %`).join(' + ') }));
  })();
  // Le temps « affiché »: le clic, sinon la séance en cours si on l'a donnée.
  const a = $derived(e > 0 ? e : ici);
  const cur = $derived(a > 0 ? S[a - 1] : null);
</script>

<div class="visuel session" bind:this={hote}>
  <svg viewBox="0 0 {W} 272" class="ligne" role="img" aria-label="Ligne du temps des quatorze séances, de septembre à décembre.">
    <line x1={X0} y1="70" x2={X1} y2="70" class="rail" />
    <rect x={X0} y="67" height="6" rx="3" width={a > 0 ? x(a - 1) - X0 : 0} class="progres" />
    <!-- semaine de lecture -->
    <g class="lecture" style="transform: translate({xLecture}px, 70px)">
      <rect x="-22" y="-12" width="44" height="24" />
      <text y="-24" class="lib">lecture</text>
    </g>
    {#if ici > 0}
      <g class="ici" style="transform: translate({x(ici - 1)}px, 0px)">
        <text y="16" class="ici-t">vous êtes ici</text>
        <path d="M 0 22 L 0 40 M -9 31 L 0 40 L 9 31" class="ici-f" />
      </g>
    {/if}
    {#if ici === 13}
      <!-- à la séance 13 : la prochaine fois, c'est l'examen (étiquette à droite
           du nœud 14, pour ne pas toucher « vous êtes ici ») -->
      <g class="ici" style="transform: translate({x(13)}px, 0px)">
        <text x="30" y="44" class="ici-t ici-g">examen final</text>
        <path d="M 26 40 L 13 56 M 13 47 L 13 56 L 21 54" class="ici-f" />
      </g>
    {/if}
    <!-- grève annoncée le 12 novembre (séance 10) : le mot au-dessus du nœud -->
    <g class="greve" style="transform: translate({x(9)}px, 70px)">
      <text y="-30" class="greve-t">grève ?</text>
      <path d="M 0 -20 L 0 -16" class="greve-f" />
    </g>
    {#each S as s, i}
      {@const on = a === i + 1}
      {@const fait = a > i + 1}
      <g class="noeud p{s.p}" class:on class:fait style="transform: translate({x(i)}px, 70px)">
        <circle r={on ? 20 : 11} />
        <text y={on ? 7 : 5} class="n">{s.n}</text>
        <text y="44" class="date">{s.c}</text>
      </g>
    {/each}
    <!-- parties -->
    <g class="parties">
      <line x1={x(0)} y1="130" x2={x(4)} y2="130" class="p1" /><text x={(x(0) + x(4)) / 2} y="154" class="pl">1 · Concepts de base</text>
      <line x1={x(6)} y1="130" x2={x(8)} y2="130" class="p2" /><text x={(x(6) + x(8)) / 2} y="154" class="pl">2 · Régression</text>
      <line x1={x(9)} y1="130" x2={x(13)} y2="130" class="p3" /><text x={(x(9) + x(13)) / 2} y="154" class="pl">3 · Inférence causale</text>
    </g>
    <!-- évaluations -->
    <g class="evals">
      <line x1={X0} y1="196" x2={X1} y2="196" class="rail2" />
      <text x={X0} y="180" class="evals-t">évaluations</text>
      {#each EVALS as v}
        {#if v.xo !== null}<line x1={v.xo} y1="196" x2={v.x} y2="196" class="ouvre" />{/if}
        <g class="eval {v.groupe}" style="transform: translate({v.x}px, 196px)">
          <path d="M 0 -8 L 8 0 L 0 8 L -8 0 Z" class="los" />
          <text y={v.rang ? 56 : 26} class="ev-nom">{v.nom}</text>
          <text y={v.rang ? 70 : 40} class="ev-date">{jour(v.date)}</text>
        </g>
      {/each}
    </g>
  </svg>

  {#if cur}
    {#key e}
      <div class="fiche">
        <div class="texte">
          <span class="num">{String(cur.n).padStart(2, '0')}</span>
          <span class="dt">{cur.d}{cur.p ? ' · partie ' + cur.p + ' · ' + PARTIES[cur.p] : ''}</span>
          <h2>{cur.t}</h2>
          <p class="quoi">{cur.q}</p>
          {#if cur.note}<p class="note">{cur.note}</p>{/if}
        </div>
        <div class="glyphe"><Glyphe n={cur.g ?? cur.n} /></div>
      </div>
    {/key}
  {:else}
    <div class="fiche vue">
      <div class="texte">
        <span class="num">14</span>
        <span class="dt">du 3 septembre au 10 décembre</span>
        <h2>Quatorze séances, trois parties</h2>
      </div>
      <div class="glyphe"><Glyphe n={1} /></div>
    </div>
  {/if}
</div>

<style>
  .session { display: flex; flex-direction: column; gap: 0.6em; }
  .ligne { width: 100%; height: auto; display: block; }
  .rail { stroke: var(--dk-filet); stroke-width: 6; stroke-linecap: round; }
  .progres { fill: var(--dk-accent); transition: width 0.7s cubic-bezier(0.65, 0, 0.25, 1); }
  .lecture rect { fill: var(--dk-fond-2); stroke: var(--dk-filet); stroke-width: 2; }
  .lecture .lib { font-family: var(--dk-mono); font-size: 12px; letter-spacing: 0.12em; text-anchor: middle; fill: var(--dk-gris-2); }
  .greve-t { font-family: var(--dk-mono); font-size: 14px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; text-anchor: middle; fill: var(--dk-accent); }
  .greve-f { stroke: var(--dk-accent); stroke-width: 3; }
  .rail2 { stroke: var(--dk-filet); stroke-width: 3; stroke-linecap: round; }
  .evals-t { font-family: var(--dk-mono); font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; fill: var(--dk-gris-2); }
  .ouvre { stroke: var(--dk-accent); stroke-width: 5; stroke-linecap: round; opacity: 0.35; }
  .los { fill: var(--dk-accent); }
  .eval.dc .los { fill: var(--dk-gris-2); }
  .eval.tr .los { fill: var(--dk-encre); }
  .ev-nom { font-family: var(--dk-mono); font-size: 13px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .eval.dc .ev-nom { fill: var(--dk-gris); font-weight: 600; }
  .ev-date { font-family: var(--dk-mono); font-size: 12px; text-anchor: middle; fill: var(--dk-gris); }
  .ici-t.ici-g { text-anchor: start; }
  .ici-t { font-family: var(--dk-mono); font-size: 15px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; text-anchor: middle; fill: var(--dk-accent); }
  .ici-f { fill: none; stroke: var(--dk-accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; animation: saute 1.2s ease-in-out infinite; }
  @keyframes saute { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(5px); } }
  .noeud circle { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 3; transition: r 0.4s, fill 0.4s, stroke 0.4s; }
  .noeud.p2 circle { stroke: var(--dk-gris); }
  .noeud.p3 circle { stroke: var(--dk-accent); }
  .noeud.p0 circle { stroke-dasharray: 5 4; }
  .noeud.fait circle { fill: var(--dk-encre); }
  .noeud.fait.p3 circle { fill: var(--dk-accent); }
  .noeud.on circle { fill: var(--dk-accent); stroke: var(--dk-accent); }
  .noeud .n { font-family: var(--dk-mono); font-size: 14px; font-weight: 600; text-anchor: middle; fill: var(--dk-encre); transition: font-size 0.4s, fill 0.4s; }
  .noeud.fait .n, .noeud.on .n { fill: var(--dk-fond); }
  .noeud.on .n { font-size: 22px; }
  .noeud .date { font-family: var(--dk-mono); font-size: 12px; text-anchor: middle; fill: var(--dk-gris); }
  .noeud.on .date { fill: var(--dk-accent); font-weight: 600; }
  .parties line { stroke-width: 5; stroke-linecap: round; }
  .parties .p1 { stroke: var(--dk-encre); } .parties .p2 { stroke: var(--dk-gris); } .parties .p3 { stroke: var(--dk-accent); }
  .pl { font-family: var(--dk-mono); font-size: 13px; letter-spacing: 0.1em; text-anchor: middle; fill: var(--dk-gris); }
  .fiche { display: grid; grid-template-columns: 1.25fr 1fr; gap: 2em; align-items: center; animation: entre 0.45s both; min-height: 15em; }
  @keyframes entre { from { opacity: 0; transform: translateY(0.6em); } to { opacity: 1; transform: none; } }
  .texte { display: flex; flex-direction: column; gap: 0.25em; }
  .num { font-family: var(--dk-mono); font-size: 3.6em; line-height: 1; font-weight: 600; color: var(--dk-accent); }
  .dt { font-size: 0.7em; letter-spacing: 0.14em; text-transform: uppercase; color: var(--dk-gris); font-weight: 600; }
  .texte h2 { margin: 0.1em 0 0.2em; font-size: 1.45em; line-height: 1.15; }
  .quoi { margin: 0; font-size: 1em; line-height: 1.45; max-width: 24em; }
  .note { margin: 0.4em 0 0; font-size: 0.78em; color: var(--dk-accent); font-weight: 600; }
  .glyphe { max-height: 40vh; }
  .glyphe :global(svg) { max-height: 40vh; width: 100%; height: auto; }
</style>
