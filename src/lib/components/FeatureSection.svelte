<script lang="ts">
  import { asset } from "$app/paths";
  import Lightbox from "./Lightbox.svelte";

  type Crop = { x: number; y: number; w: number; h: number };

  type Shot = {
    name: string;
    crop: Crop;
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
  }: {
    id: string;
    heading: string;
    points?: string[];
    shot?: Shot;
  } = $props();
</script>

<section
  {id}
  class="mx-auto grid max-w-[1200px] gap-8 px-4 py-12 lg:grid-cols-[17rem_1fr] lg:gap-12 md:px-8 md:py-24"
>
  <div class="max-w-[68ch]">
    <h2 class="display bolt text-h3 text-bone md:text-h2">{heading}</h2>
    {#if points.length > 0}
      <ul class="mt-4 list-disc space-y-1 pl-5 text-mist marker:text-line">
        {#each points as point (point)}
          <li>{point}</li>
        {/each}
      </ul>
    {/if}
  </div>

  {#if shot}
    <div
      class="crop"
      style:--crop-x={shot.crop.x}
      style:--crop-y={shot.crop.y}
      style:--crop-w={shot.crop.w}
      style:--crop-ratio={(shot.crop.w * shot.width) /
        (shot.crop.h * shot.height)}
    >
      <Lightbox
        src={asset(`/screenshots/${shot.name}.webp`)}
        srcSm={asset(`/screenshots/${shot.name}-sm.webp`)}
        srcMd={asset(`/screenshots/${shot.name}-md.webp`)}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes="(min-width: 1200px) 840px, (min-width: 1024px) 70vw, (min-width: 768px) 100vw, 200vw"
        class="cut-corner block aspect-[4/3] w-full overflow-hidden bg-line p-px focus-visible:outline-offset-[-3px] {shot.frameClass ??
          'md:aspect-auto'}"
        imgClass="cut-corner h-auto w-[200%] max-w-none {shot.imgClass ??
          'md:w-full'}"
      />
    </div>
  {/if}
</section>

<style>
  @media (width < 48rem) {
    .crop :global(button) {
      aspect-ratio: var(--crop-ratio);
    }

    .crop :global(img) {
      width: calc(100% / var(--crop-w));
      translate: calc(var(--crop-x) * -100%) calc(var(--crop-y) * -100%);
    }
  }
</style>
