<script lang="ts">
  import { asset } from "$app/paths";
  import { Download } from "lucide-svelte";
  import ShareLinkButton from "./ShareLinkButton.svelte";

  let { mobile = false }: { mobile?: boolean } = $props();
</script>

<section id="hero" class="streak overflow-hidden">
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
      class="slant h-16 w-auto md:h-24"
      style:--i={0}
    />

    <h1
      class="slant mt-8 max-w-2xl text-xl font-medium text-bone md:text-[1.6875rem]"
      style:--i={1}
    >
      A modern Magic: The Gathering deck building app for your desktop
    </h1>

    {#if mobile}
      <div class="slant mt-10 flex flex-col items-center gap-3" style:--i={2}>
        <ShareLinkButton id="hero-share" />
        <p class="text-mist">Desktop app only (for now)</p>
      </div>
    {:else}
      <a href="#download" class="cta slant mt-10" style:--i={2}>
        <Download class="size-5" aria-hidden="true" />
        Download
      </a>
    {/if}
  </div>

  <div
    class="slant mx-auto mt-12 max-w-[1200px] px-4 md:mt-16 md:px-8"
    style:--i={3}
  >
    <div
      class="cut-corner aspect-[4/3] overflow-hidden bg-line p-px md:aspect-auto"
    >
      <img
        src={asset("/screenshots/hero-search.webp")}
        srcset="{asset('/screenshots/hero-search-sm.webp')} 768w, {asset(
          '/screenshots/hero-search-md.webp',
        )} 1600w, {asset('/screenshots/hero-search.webp')} 2272w"
        sizes="(min-width: 1200px) 1136px, (min-width: 768px) 100vw, 220vw"
        alt="TCG Lightning search results for red and green commanders with power 5 or more"
        width="2272"
        height="1420"
        loading="eager"
        fetchpriority="high"
        class="cut-corner h-auto w-[220%] max-w-none md:w-full"
      />
    </div>
  </div>
</section>

<style>
  .streak {
    background: linear-gradient(
        112deg,
        transparent 36%,
        rgb(255 23 31 / 0.15) 46%,
        rgb(255 23 31 / 0.03) 54%,
        transparent 62%
      )
      0 0 / 100% 34rem no-repeat;
  }

  @media (width >= 48rem) {
    .streak {
      background-size: 100% 47.5rem;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    .slant {
      animation: slant-in 600ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
      animation-delay: calc(var(--i) * 90ms + 80ms);
    }
  }

  @keyframes slant-in {
    from {
      opacity: 0;
      transform: translateX(-28px) skewX(-10deg);
    }
  }
</style>
