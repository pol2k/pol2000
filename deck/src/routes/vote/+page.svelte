<script>
  /** /vote/ — même contenu que le haut de l'accueil (lib/site/Vote.svelte). */
  import { base } from '$app/paths';
  import Bandeau from '$lib/site/Bandeau.svelte';
  import Pied from '$lib/site/Pied.svelte';
  import Vote from '$lib/site/Vote.svelte';
</script>

<svelte:head>
  <title>Vote · POL-2000 · Automne 2026</title>
  <meta name="robots" content="noindex" />
  <meta name="description" content="Vote des étudiant.e.s de POL-2000 sur l'annulation de l'examen 3." />
  <link rel="icon" type="image/svg+xml" href="{base}/img/pol2000_logo.svg" />
</svelte:head>

<Bandeau retour />

<main>
  <Vote />
</main>

<Pied />

<style>
  main { max-width: var(--largeur); margin: 0 auto; padding: 0 var(--marge); }
</style>
