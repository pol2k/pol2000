<script>
  /**
   * Nos résultats, l'atelier du travail final (Medeiros 2021 refait avec la
   * CES 2025) : les deux graphiques univariés tels que ggplot les dessine
   * en classe, puis le tableau des deux régressions. Chiffres et images :
   * outils/seance13_atelier.R.
   *
   *   vue 'graphiques' : Y (histogramme) et X (diagramme en bâtons);
   *   vue 'tableau'    : le tableau de régression, comme modelsummary.
   */
  import { base } from '$app/paths';
  import { ATELIER as A } from '$lib/data/seance13_atelier.js';

  let { vue = 'graphiques' } = $props();

  const LIGNES = [
    ['(Intercept)', 'Constante'],
    ['populiste', 'Les politiciens ne se soucient pas des gens'],
    ['age', 'Âge'],
    ['femme', 'Femme'],
    ['universitaire', 'Diplôme universitaire'],
    ['quebec', 'Québec']
  ];
  const fr = (x, d = 3) => x.toFixed(d).replace('.', ',').replace('-', '−');
  const etoiles = (p) => (p < 0.001 ? '***' : p < 0.01 ? '**' : p < 0.05 ? '*' : p < 0.1 ? '+' : '');
  const cell = (m, k) => (k in m.coef ? { c: fr(m.coef[k]) + etoiles(m.p[k]), s: '(' + fr(m.se[k]) + ')' } : null);
  const nb = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
</script>

{#if vue === 'graphiques'}
  <div class="visuel c13at-g">
    <figure>
      <figcaption><b>Y</b> · geom_histogram()</figcaption>
      <img src="{base}/img/s13-atelier-y.png" alt="Histogramme du sentiment envers le Parti conservateur, de 0 à 100 : un grand pic à 0, puis une distribution assez plate, et un autre pic près de 100." />
    </figure>
    <figure>
      <figcaption><b>X</b> · geom_bar()</figcaption>
      <img src="{base}/img/s13-atelier-x.png" alt="Diagramme en bâtons de l’accord avec « les politiciens ne se soucient pas des gens » : la réponse la plus fréquente est « plutôt d’accord »." />
    </figure>
  </div>
  <p class="c13at-cap">Sorties de R (ggplot2) · Étude électorale canadienne 2025</p>
{:else}
  <div class="visuel c13at-t">
    <table>
      <thead><tr><th></th><th>Modèle 1</th><th>Modèle 2</th></tr></thead>
      <tbody>
        {#each LIGNES as [k, nom] (k)}
          {@const a = cell(A.modele1, k)}
          {@const b = cell(A.modele2, k)}
          <tr class:x={k === 'populiste'}>
            <td>{nom}</td>
            <td>{#if a}<span>{a.c}</span><small>{a.s}</small>{/if}</td>
            <td>{#if b}<span>{b.c}</span><small>{b.s}</small>{/if}</td>
          </tr>
        {/each}
        <tr class="gof g1"><td>N</td><td>{nb(A.modele1.n)}</td><td>{nb(A.modele2.n)}</td></tr>
        <tr class="gof"><td>R²</td><td>{fr(A.modele1.r2)}</td><td>{fr(A.modele2.r2)}</td></tr>
      </tbody>
    </table>
    <p class="c13at-cap">+ p &lt; 0,1 · * p &lt; 0,05 · ** p &lt; 0,01 · *** p &lt; 0,001 · erreurs types entre parenthèses · Y : sentiment envers le Parti conservateur (0 à 100) · CES 2025, données non pondérées</p>
  </div>
{/if}

<style>
  .c13at-g { width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 1.2em; }
  .c13at-g figure { margin: 0; border: 2px solid var(--dk-filet); background: #fff; padding: 0.5em; }
  .c13at-g figcaption { font-size: 0.7em; color: var(--dk-gris); margin-bottom: 0.3em; }
  .c13at-g figcaption b { color: var(--dk-accent); font-size: 1.3em; margin-right: 0.4em; }
  .c13at-g img { display: block; width: 100%; height: auto; max-height: 48vh; object-fit: contain; }
  .c13at-cap { margin: 0.4em 0 0; font-size: 0.62em; color: var(--dk-gris); line-height: 1.45; }
  .c13at-t { width: 100%; max-width: 50em; margin: 0 auto; }
  table { width: 100%; border-collapse: collapse; font-size: 0.82em; }
  th { text-align: right; padding: 0.35em 0.8em; border-bottom: 3px solid var(--dk-encre); }
  td { padding: 0.25em 0.8em; border-bottom: 1px solid var(--dk-filet); text-align: right; vertical-align: top; }
  td:first-child { text-align: left; }
  td span { display: block; font-weight: 700; }
  td small { display: block; color: var(--dk-gris); }
  tr.x td { background: var(--dk-fond-2); }
  tr.x td span { color: var(--dk-accent); }
  tr.gof td { font-weight: 600; }
  tr.g1 td { border-top: 3px solid var(--dk-encre); }
</style>
