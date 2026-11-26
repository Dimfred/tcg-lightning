<script lang="ts">
  import "../app.css";
  import "@fontsource/inter/latin-400.css";
  import "@fontsource/inter/latin-600.css";
  import "@fontsource-variable/archivo/wdth-italic.css";
  import Navigation from "$lib/components/Navigation.svelte";
  import SiteFooter from "$lib/components/SiteFooter.svelte";

  let { children } = $props();
</script>

<div class="flex min-h-dvh flex-col">
  <Navigation />
  <main class="flex-1">
    {@render children()}
  </main>
  <SiteFooter />
</div>
