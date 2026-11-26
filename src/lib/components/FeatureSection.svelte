<script lang="ts">
  import { asset } from "$app/paths";
  import type { Snippet } from "svelte";
  import Lightbox from "./Lightbox.svelte";

  type Shot = {
    name: string;
    alt: string;
    width: number;
    height: number;
    frameClass?: string;
    imgClass?: string;
  };

  let {
    id,
    heading,
    text,
    shot,
    children,
  }: {
    id: string;
    heading: string;
    text: string[];
    shot?: Shot;
    children?: Snippet;
  } = $props();
</script>

<section
  {id}
  class="mx-auto grid max-w-[1200px] gap-8 px-4 py-16 lg:grid-cols-[17rem_1fr] lg:gap-12 md:px-8 md:py-24"
>
  <div class="max-w-[68ch]">
    <h2 class="display text-h3 text-bone md:text-h2">{heading}</h2>
    {#each text as paragraph (paragraph)}
      <p class="mt-4 text-mist">{paragraph}</p>
    {/each}
  </div>

  {#if shot}
    <Lightbox
      src={asset(`/screenshots/${shot.name}.webp`)}
      srcSm={asset(`/screenshots/${shot.name}-sm.webp`)}
      srcMd={asset(`/screenshots/${shot.name}-md.webp`)}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      sizes="(min-width: 1200px) 840px, (min-width: 1024px) 70vw, (min-width: 768px) 100vw, 200vw"
      class="block aspect-[4/3] w-full overflow-hidden rounded-lg border border-line {shot.frameClass ??
        'md:aspect-auto'}"
      imgClass="h-auto w-[200%] max-w-none {shot.imgClass ?? 'md:w-full'}"
    />
  {:else}
    {@render children?.()}
  {/if}
</section>
