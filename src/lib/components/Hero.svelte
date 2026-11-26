<script lang="ts">
  import { asset } from "$app/paths";
  import { page } from "$app/state";
  import { Download, Search, Share } from "lucide-svelte";

  const QUERY = "is:commander id<=rg pow>=5";
  const SHARE_LABELS = {
    idle: "Send me the link",
    copied: "Link copied",
    failed: "Open tcg-lightning.com on your computer",
  };

  let { mobile }: { mobile: boolean } = $props();

  let shareState = $state<keyof typeof SHARE_LABELS>("idle");

  async function shareLink(): Promise<void> {
    const url = page.url.origin;
    if (navigator.share) {
      try {
        await navigator.share({ title: "TCG Lightning", url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      shareState = "copied";
    } catch {
      shareState = "failed";
    }
  }
</script>

<section id="hero" class="overflow-hidden" style:--chars={QUERY.length}>
  <div
    class="mx-auto flex max-w-[1200px] flex-col items-center px-4 pt-12 text-center md:px-8 md:pt-20"
  >
    <img
      src={asset("/logo_full.webp")}
      srcset="{asset('/logo_full-sm.webp')} 480w, {asset(
        '/logo_full.webp',
      )} 956w"
      sizes="(min-width: 768px) 389px, 259px"
      alt="TCG Lightning"
      width="956"
      height="236"
      class="h-16 w-auto md:h-24"
    />

    <h1 class="mt-8 max-w-2xl text-xl text-bone md:text-[1.6875rem]">
      A modern Magic: The Gathering deck building app for your desktop
    </h1>
    <p class="mt-3 text-mist md:text-lead">
      Free · works offline · Windows, macOS, Linux
    </p>

    <div
      class="mt-10 flex h-14 w-full max-w-xl items-center gap-3 rounded-md border border-line bg-slate px-4 text-left font-mono text-bone md:text-lead"
    >
      <Search class="size-5 shrink-0 text-mist" aria-hidden="true" />
      <span class="sr-only">Search: {QUERY}</span>
      <span class="whitespace-nowrap" aria-hidden="true"
        ><span class="typed">{QUERY}</span><span class="caret"></span></span
      >
    </div>

    {#if mobile}
      <button type="button" class="cta mt-6" onclick={shareLink}>
        <Share class="size-5" aria-hidden="true" />
        <span aria-live="polite">{SHARE_LABELS[shareState]}</span>
      </button>
    {:else}
      <a href="#download" class="cta mt-6">
        <Download class="size-5" aria-hidden="true" />
        Download
      </a>
    {/if}
  </div>

  <div class="shot mx-auto mt-12 max-w-[1200px] px-4 md:mt-16 md:px-8">
    <div
      class="aspect-[4/3] overflow-hidden rounded-lg border border-line md:aspect-auto"
    >
      <img
        src={asset("/screenshots/hero-search.webp")}
        srcset="{asset('/screenshots/hero-search-sm.webp')} 768w, {asset(
          '/screenshots/hero-search.webp',
        )} 2880w"
        sizes="(min-width: 1200px) 1136px, (min-width: 768px) 100vw, 220vw"
        alt="TCG Lightning search results for red and green commanders with power 5 or more"
        width="2880"
        height="1800"
        loading="eager"
        fetchpriority="high"
        class="h-auto w-[220%] max-w-none md:w-full"
      />
    </div>
  </div>
</section>

<style>
  .typed {
    display: inline-block;
    overflow: hidden;
    white-space: pre;
    vertical-align: bottom;
    width: calc(var(--chars) * 1ch);
  }

  .caret {
    display: inline-block;
    width: 2px;
    height: 1.25em;
    margin-left: 1px;
    background: var(--logo);
    vertical-align: text-bottom;
  }

  .cta {
    display: inline-flex;
    height: 3rem;
    align-items: center;
    gap: 0.5rem;
    border-radius: var(--radius);
    background: var(--logo);
    padding: 0 1.25rem;
    font-weight: 600;
    color: var(--ink);
  }

  .cta:hover {
    background: color-mix(in srgb, var(--logo) 88%, white);
  }

  @media (prefers-reduced-motion: no-preference) {
    .typed {
      animation: type calc(var(--chars) * 40ms) steps(var(--chars)) 300ms both;
    }

    .caret {
      animation: blink 1s steps(1) infinite;
    }

    .shot {
      animation: shot-in 450ms ease-out calc(var(--chars) * 40ms + 400ms) both;
    }
  }

  @keyframes type {
    from {
      width: 0;
    }
  }

  @keyframes blink {
    50% {
      opacity: 0;
    }
  }

  @keyframes shot-in {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
</style>
