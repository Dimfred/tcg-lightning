<script lang="ts">
  import "../app.css";
  import "@fontsource/inter/latin-400.css";
  import "@fontsource/inter/latin-600.css";
  import "@fontsource-variable/archivo/wdth-italic.css";
  import Navigation from "$lib/components/Navigation.svelte";
  import SiteFooter from "$lib/components/SiteFooter.svelte";

  let { children } = $props();
</script>

<a
  href="#main"
  id="skip-to-content"
  class="sr-only rounded-md bg-bone text-small text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-[60] focus:px-4 focus:py-2"
  >Skip to content</a
>
<div class="flex min-h-dvh flex-col">
  <Navigation />
  <main id="main" class="flex-1">
    {@render children()}
  </main>
  <SiteFooter />
</div>
