<script>
  /**
   * Le bilan de la séance 13 : cinq méthodes, leur idée, et ce qu'il faut
   * croire pour que chacune donne un effet causal. Tout est visible
   * d'emblée, sans clic. D'après Arel-Bundock (2021), partie III.
   */
  const M = [
    { m: 'Expérience aléatoire', i: 'Le hasard choisit le groupe', c: 'Rien d’autre que le hasard ne décide qui est traité' },
    { m: 'Expérience naturelle', i: 'Le hasard l’a fait pour nous', c: 'Le tirage n’a pas été truqué' },
    { m: 'Discontinuité', i: 'Juste au-dessus du seuil contre juste en dessous', c: 'Près du seuil, les deux groupes se ressemblent' },
    { m: 'Effets fixes', i: 'Comparer chacun avec lui-même', c: 'Ce qui fausse la comparaison ne change pas dans le temps' },
    { m: 'Doubles différences', i: 'Avant, après, avec un groupe témoin', c: 'Sans traitement, les deux groupes auraient évolué en parallèle' }
  ];
</script>

<table class="visuel c13r">
  <thead>
    <tr><th>Méthode</th><th>L’idée</th><th>Ce qu’il faut croire</th></tr>
  </thead>
  <tbody>
    {#each M as r (r.m)}
      <tr><th scope="row">{r.m}</th><td>{r.i}</td><td>{r.c}</td></tr>
    {/each}
  </tbody>
</table>

<style>
  .c13r { width: 100%; margin-top: 0.6em; border-collapse: collapse; font-size: 0.85em; line-height: 1.3; table-layout: fixed; }
  .c13r thead th { font-size: 0.95em; font-weight: 600; color: var(--dk-gris); text-align: left; padding: 0 0.8em 0.4em 0; border-bottom: 2px solid var(--dk-encre); }
  .c13r thead th:first-child { width: 24%; }
  .c13r thead th:nth-child(2) { width: 34%; }
  .c13r tbody th, .c13r td { text-align: left; vertical-align: top; padding: 0.55em 0.8em 0.55em 0; border-bottom: 2px solid var(--dk-encre); }
  .c13r tbody th { font-weight: 700; color: var(--dk-accent); }
  .c13r td:last-child { font-weight: 600; }
  .c13r tbody tr:last-child td { border-bottom: 2px solid var(--dk-encre) !important; }
</style>
