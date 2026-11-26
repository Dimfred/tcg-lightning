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
    points = [],
    shot,
    children,
  }: {
    id: string;
    heading: string;
    points?: string[];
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
    {#if points.length > 0}
      <ul class="mt-4 list-disc space-y-1 pl-5 text-mist marker:text-line">
        {#each points as point (point)}
          <li>{point}</li>
        {/each}
      </ul>
    {/if}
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
