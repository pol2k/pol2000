<script>
  /**
   * Les quatre biais qui faussent une régression (Arel-Bundock 2021, ch. 8 à
   * 11), un même gabarit : à gauche le schéma, à droite une jauge, « le vrai
   * effet » et « ce que trouve la régression ». Une phrase par clic.
   *
   *   type 'lipset'       la richesse d'un pays → la démocratie, et son
   *                       histoire hors de la comparaison (Lipset 1959,
   *                       Acemoglu et al. 2008) : positif entre pays, à peu
   *                       près nul une fois l'histoire neutralisée;
   *        'pompiers'     l'exemple du livre : pompiers → dommages, et
   *                       l'intensité du feu (p. 147-148); le vrai effet est
   *                       négatif, le coefficient sort positif;
   *        'omise'        GOA : scolarité → intérêt, et une famille qui parle
   *                       de politique, hors du modèle (p. 147-148);
   *        'selection'    nuage : les moins intéressés ne répondent pas, la
   *                       droite change (p. 158-160); puis l'autre sens du
   *                       mot, la sélection dans le traitement (p. 164-166);
   *        'mesure'       nuage : la scolarité mal mesurée, chaque point
   *                       glisse, la droite s'aplatit (p. 175-176);
   *        'echelle'      la même chose, avec quatre questions : les points
   *                       reviennent près de leur place (séance 9);
   *        'simultaneite' suivre les nouvelles ⇄ intérêt pour la politique
   *                       (p. 177-179) : pas de sens, un « ? ».
   *
   * Les points et les pentes viennent de src/lib/data/seance13c.js
   * (outils/seance13c_data.R), des données inventées.
   */
  import { brancherTemps } from '../temps.js';
  import { BIAIS } from '$lib/data/seance13c.js';

  let { type = 'omise' } = $props();

  const T = {
    pompiers: {
      jauge: 2, vrai: -0.25, trouve: 0.4, min: -0.6, max: 0.7, page: '147-148',
      leg: [
        'Plus il y a de pompiers sur un incendie, plus il y a de dommages. Les pompiers causent-ils les dommages ?',
        'Un gros feu fait venir plus de pompiers, et il cause plus de dommages. L’intensité du feu agit sur les deux.',
        'En vrai, les pompiers réduisent les dommages. Sans l’intensité du feu dans le modèle, le coefficient sort positif.'
      ]
    },
    lipset: {
      jauge: 2, vrai: 0, trouve: 0.42, min: -0.2, max: 0.6, page: '147-155', src: 'Schéma d’après Lipset (1959) et Acemoglu et al. (2008)',
      leg: [
        'Lipset : plus un pays est riche, plus il est démocratique. La richesse cause-t-elle la démocratie ?',
        'L’histoire de chaque pays, sa colonisation, ses institutions, agit sur sa richesse et sur sa démocratie. Elle n’est pas dans la comparaison.',
        'Comparer des pays entre eux donne un coefficient positif. Selon Acemoglu et ses collègues, une fois l’histoire neutralisée, l’effet de la richesse est à peu près nul.'
      ]
    },
    omise: {
      jauge: 2, vrai: BIAIS.omise.vrai, trouve: BIAIS.omise.trouve, page: '147-155',
      leg: [
        'On veut l’effet de la scolarité sur l’intérêt pour la politique.',
        'Une famille qui parle de politique pousse vers plus d’études et vers plus d’intérêt. Elle n’est pas dans le modèle.',
        'Le coefficient mélange l’effet des études et celui de la famille : ici, il est trop haut. Il peut aussi être trop bas, selon le sens des flèches.',
        'Dans votre travail : contrôlez la variable si la CES la mesure. Sinon, nommez-la, et dites dans quel sens elle fausse le coefficient.'
      ]
    },
    selection: {
      jauge: 2, vrai: BIAIS.complet[1], trouve: BIAIS.selection[1], page: '156-166',
      leg: [
        'Toute la population : plus de scolarité, plus d’intérêt pour la politique.',
        'Les moins intéressés ne répondent pas au sondage. Il ne reste que ceux du haut.',
        'Avec ceux qui restent, la droite change : le coefficient est faussé. Choisir ses cas selon Y biaise le résultat.',
        'Le même mot a un deuxième sens : qui choisit de recevoir le traitement. Les plus intéressés choisissent l’université, par exemple.',
        'Dans votre travail : dites qui manque dans vos données, et à qui vos résultats s’appliquent.'
      ]
    },
    mesure: {
      jauge: 2, vrai: BIAIS.complet[1], trouve: BIAIS.mesure[1], page: '169-176',
      leg: [
        'Les connaissances politiques, si on pouvait les mesurer parfaitement.',
        'Mesurées avec une seule question de quiz, chaque réponse contient une part de chance. Chaque point glisse un peu à gauche ou à droite.',
        'La droite s’aplatit : le coefficient est tiré vers zéro. Le livre l’appelle le biais d’atténuation.',
        'Une erreur dans Y, elle, ne déplace pas le coefficient. Elle le rend seulement moins précis.',
        'Dans votre travail : mesurez un concept avec plusieurs questions plutôt qu’une, comme à la séance 9.'
      ]
    },
    echelle: {
      jauge: 1, vrai: BIAIS.complet[1], trouve: BIAIS.echelle[1], avant: BIAIS.mesure[1], page: '169-176',
      leg: [
        'Une seule question : la droite est trop plate.',
        'La moyenne de quatre questions : les erreurs se compensent en partie. Les points reviennent près de leur place.',
        'Le coefficient se rapproche du vrai effet. C’est pour ça qu’on a construit des échelles à la séance 9.'
      ]
    },
    simultaneite: {
      jauge: 2, vrai: null, trouve: null, page: '177-179',
      leg: [
        'On veut l’effet de suivre les nouvelles sur l’intérêt pour la politique.',
        'Mais l’intérêt pour la politique pousse aussi à suivre les nouvelles.',
        'Le coefficient mélange les deux sens. On ne sait pas quelle part va dans quel sens.',
        'Dans votre travail : prenez X dans la première vague de la CES, pendant la campagne, et Y dans la deuxième, après l’élection. Ou tirez X au sort : c’est une expérience.'
      ]
    }
  };
  const t = T[type];
  const LEG = t.leg;

  let e = $state(0);
  let hote = $state(null);
  $effect(() => {
    if (!hote) return;
    e = 0;
    return brancherTemps(hote, { total: LEG.length - 1, lire: () => e, ecrire: (v) => (e = v) });
  });

  // Le nuage : scolarité de 4 à 22 ans, intérêt de 0 à 10.
  const PX = (x) => 130 + ((x - 4) / 19) * 650;
  const PY = (y) => 470 - y * 40;
  const droite = ([a, b], x0 = 4, x1 = 23) => ({ x1: PX(x0), y1: PY(a + b * x0), x2: PX(x1), y2: PY(a + b * x1) });
  const L0 = droite(BIAIS.complet);
  const garde = BIAIS.points.filter((p) => p[1] >= BIAIS.seuil);
  const LS = droite(BIAIS.selection, Math.min(...garde.map((p) => p[0])), 23);
  const LM = droite(BIAIS.mesure);
  const LE = droite(BIAIS.echelle);

  // La jauge : de 0 à 0,6.
  const MIN = t.min ?? 0, MAX = t.max ?? 0.6;
  const GX = (v) => 900 + ((v - MIN) / (MAX - MIN)) * 440;
  const fr = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
</script>

{#snippet boite(x, y, l1, l2, cl = '', w = 270)}
  <rect x={x} y={y} width={w} height="96" class="c13b-boite {cl}" />
  <text x={x + w / 2} y={l2 ? y + 42 : y + 57} class="c13b-bt {cl}">{l1}</text>
  {#if l2}<text x={x + w / 2} y={y + 72} class="c13b-bt {cl}">{l2}</text>{/if}
{/snippet}

<div class="visuel c13b" bind:this={hote}>
  <svg viewBox="0 0 1400 540" role="img" aria-label={LEG.join(' ')}>
    <defs>
      <marker id="c13b-f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="c13b-pointe" /></marker>
      <marker id="c13b-fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="c13b-pointer" /></marker>
    </defs>

    {#if type === 'omise' || type === 'pompiers' || type === 'lipset'}
      {#if type === 'omise'}
        {@render boite(40, 330, 'Scolarité')}
        {@render boite(500, 330, 'Intérêt pour', 'la politique')}
      {:else if type === 'lipset'}
        {@render boite(40, 330, 'Richesse', 'du pays')}
        {@render boite(500, 330, 'Démocratie')}
      {:else}
        {@render boite(40, 330, 'Nombre', 'de pompiers')}
        {@render boite(500, 330, 'Dommages')}
      {/if}
      <line x1="310" y1="378" x2="496" y2="378" class="c13b-fl" marker-end="url(#c13b-f)" />
      <text x="405" y="360" class="c13b-q" class:c13b-cache={e >= 1}>?</text>
      <g class="c13b-app" class:c13b-vu={e >= 1}>
        {#if type === 'omise'}
          {@render boite(250, 60, 'Famille qui parle', 'de politique', 'c13b-z', 310)}
        {:else if type === 'lipset'}
          {@render boite(250, 60, 'Histoire', 'du pays', 'c13b-z', 310)}
        {:else}
          {@render boite(270, 60, 'Intensité', 'du feu', 'c13b-z')}
        {/if}
        <text x="405" y="44" class="c13b-note">{type === 'lipset' ? 'pas dans la comparaison' : 'pas dans le modèle'}</text>
        <line x1="330" y1="160" x2="190" y2="324" class="c13b-fl c13b-r" marker-end="url(#c13b-fr)" />
        <line x1="480" y1="160" x2="620" y2="324" class="c13b-fl c13b-r" marker-end="url(#c13b-fr)" />
      </g>
    {:else if type === 'simultaneite'}
      {@render boite(40, 230, 'Suivre les', 'nouvelles')}
      {@render boite(500, 230, 'Intérêt pour', 'la politique')}
      <path d="M 200 226 C 260 120, 520 120, 600 222" class="c13b-fl" marker-end="url(#c13b-f)" />
      <g class="c13b-app" class:c13b-vu={e >= 1}>
        <path d="M 600 330 C 520 436, 260 436, 200 334" class="c13b-fl c13b-r" marker-end="url(#c13b-fr)" />
      </g>
    {:else}
      <!-- le nuage -->
      <line x1="130" y1="470" x2="780" y2="470" class="c13b-axe" />
      <line x1="130" y1="470" x2="130" y2="66" class="c13b-axe" />
      <text x="780" y="508" class="c13b-ax c13b-fin">{type === 'selection' ? 'scolarité' : 'connaissances politiques'}</text>
      <text x="130" y="50" class="c13b-ax">intérêt pour la politique</text>
      {#if type === 'selection'}
        <g class="c13b-app" class:c13b-vu={e >= 1}>
          <line x1="130" y1={PY(BIAIS.seuil)} x2="780" y2={PY(BIAIS.seuil)} class="c13b-seuil" />
          <circle r="7" cx="560" cy="448" class="c13b-pt c13b-perdu c13b-legpt" />
          <text x="576" y="455" class="c13b-ax">ne répondent pas</text>
        </g>
      {/if}
      {#each BIAIS.points as p, i (i)}
        {@const x = type === 'mesure' ? (e >= 1 ? p[2] : p[0]) : type === 'echelle' ? (e >= 1 ? p[3] : p[2]) : p[0]}
        <circle r="7" class="c13b-pt" class:c13b-perdu={type === 'selection' && e >= 1 && p[1] < BIAIS.seuil}
          style="transform: translate({PX(x)}px, {PY(p[1])}px)" />
      {/each}
      {#if type === 'echelle'}
        <line {...L0} class="c13b-ligne c13b-pale" />
        <line {...LM} class="c13b-ligne c13b-gr" class:c13b-cache={e >= 1} />
        <g class="c13b-app" class:c13b-vu={e >= 1}><line {...LE} class="c13b-ligne c13b-r" /></g>
      {:else}
        <line {...L0} class="c13b-ligne" class:c13b-pale={e >= 1} />
        <g class="c13b-app" class:c13b-vu={e >= 1}>
          <line {...(type === 'selection' ? LS : LM)} class="c13b-ligne c13b-r" />
        </g>
      {/if}
    {/if}

    <!-- la jauge -->
    <g class="c13b-app" class:c13b-vu={e >= t.jauge}>
      <text x="900" y="150" class="c13b-jt">le coefficient</text>
      <line x1="900" y1="300" x2="1350" y2="300" class="c13b-axe" />
      <line x1={GX(0)} y1="288" x2={GX(0)} y2="312" class="c13b-axe" />
      <text x={GX(0)} y="340" class="c13b-ax c13b-mil">0</text>
      {#if t.avant}
        <line x1={GX(t.avant)} y1="300" x2={GX(t.avant)} y2="336" class="c13b-mq c13b-gr" />
        <text x={GX(t.avant) - 8} y="440" class="c13b-ml c13b-gris c13b-fin">une question</text>
      {/if}
      {#if t.vrai !== null}
        <line x1={GX(t.vrai)} y1="250" x2={GX(t.vrai)} y2="300" class="c13b-mq" />
        <text x={GX(t.vrai)} y="236" class="c13b-ml">le vrai effet</text>
        <line x1={GX(t.trouve)} y1="300" x2={GX(t.trouve)} y2="350" class="c13b-mq c13b-r" />
        <text x={GX(t.trouve)} y="380" class="c13b-ml c13b-r">ce que trouve</text>
        <text x={GX(t.trouve)} y="406" class="c13b-ml c13b-r">la régression</text>
        <line x1={GX(t.vrai)} y1="300" x2={GX(t.trouve) + (t.trouve > t.vrai ? -4 : 4)} y2="300" class="c13b-fl c13b-r" marker-end="url(#c13b-fr)" />
      {:else}
        <rect x={GX(0.08)} y="282" width={GX(0.55) - GX(0.08)} height="36" class="c13b-flou" />
        <text x={(GX(0.08) + GX(0.55)) / 2} y="250" class="c13b-gq">?</text>
        <text x={(GX(0.08) + GX(0.55)) / 2} y="380" class="c13b-ml c13b-r">trop haut ? trop bas ?</text>
      {/if}
    </g>
  </svg>
  <p class="c13b-legende"><b>{e + 1}</b>{LEG[e]}</p>
  <p class="c13b-cap">{t.src ?? (type === 'omise' || type === 'pompiers' || type === 'simultaneite' ? 'Schéma' : 'Données inventées')} · Arel-Bundock (2021), p. {t.page}</p>
</div>

<style>
  .c13b { width: 100%; display: flex; flex-direction: column; gap: 0.3em; }
  svg { width: 100%; height: auto; max-height: 58vh; overflow: visible; }
  text { font-family: var(--dk-mono); }
  .c13b-boite { fill: var(--dk-fond); stroke: var(--dk-encre); stroke-width: 3; }
  .c13b-boite.c13b-z { stroke: var(--dk-accent); stroke-dasharray: 10 7; }
  .c13b-bt { font-size: 26px; font-weight: 700; text-anchor: middle; fill: var(--dk-encre); }
  .c13b-bt.c13b-z { fill: var(--dk-accent); }
  .c13b-note { font-size: 20px; text-anchor: middle; fill: var(--dk-gris); }
  .c13b-fin { text-anchor: end; }
  .c13b-mil { text-anchor: middle; }
  .c13b-fl { fill: none; stroke: var(--dk-encre); stroke-width: 4; }
  .c13b-fl.c13b-r { stroke: var(--dk-accent); }
  .c13b-pointe { fill: var(--dk-encre); }
  .c13b-pointer { fill: var(--dk-accent); }
  .c13b-q { font-size: 36px; font-weight: 700; text-anchor: middle; fill: var(--dk-gris); transition: opacity 0.4s; }
  .c13b-cache { opacity: 0; }
  .c13b-app { opacity: 0; transition: opacity 0.5s; }
  .c13b-app.c13b-vu { opacity: 1; }
  .c13b-axe { stroke: var(--dk-encre); stroke-width: 2; }
  .c13b-ax { font-size: 20px; fill: var(--dk-gris); }
  .c13b-seuil { stroke: var(--dk-gris-2); stroke-width: 2; stroke-dasharray: 8 6; }
  .c13b-pt { fill: var(--dk-encre); stroke: var(--dk-encre); stroke-width: 2; transition: transform 0.9s ease-in-out, fill 0.5s, stroke 0.5s; }
  .c13b-pt.c13b-perdu { fill: var(--dk-fond); stroke: var(--dk-gris-2); }
  .c13b-ligne { stroke: var(--dk-encre); stroke-width: 5; stroke-linecap: round; transition: opacity 0.5s; }
  .c13b-ligne.c13b-pale { opacity: 0.3; }
  .c13b-ligne.c13b-r { stroke: var(--dk-accent); }
  .c13b-ligne.c13b-gr, .c13b-mq.c13b-gr { stroke: var(--dk-gris-2); }
  .c13b-ligne.c13b-cache { opacity: 0; }
  .c13b-gris { fill: var(--dk-gris); }
  .c13b-legpt { transform: none; }
  .c13b-jt { font-size: 26px; font-weight: 700; fill: var(--dk-encre); }
  .c13b-mq { stroke: var(--dk-encre); stroke-width: 5; }
  .c13b-mq.c13b-r { stroke: var(--dk-accent); }
  .c13b-ml { font-size: 21px; font-weight: 600; text-anchor: middle; fill: var(--dk-encre); }
  .c13b-ml.c13b-r { fill: var(--dk-accent); }
  .c13b-flou { fill: var(--dk-accent); opacity: 0.25; }
  .c13b-gq { font-size: 64px; font-weight: 700; text-anchor: middle; fill: var(--dk-accent); }

  .c13b-legende { margin: 0; display: flex; align-items: baseline; gap: 0.5em; font-size: 0.95em; font-weight: 600; min-height: 2.6em; }
  .c13b-legende b { display: inline-grid; place-items: center; width: 1.5em; height: 1.5em; color: white; background: var(--dk-accent); font-size: 0.75em; flex: none; }
  .c13b-cap { margin: 0; font-size: 0.62em; color: var(--dk-gris); }
</style>
