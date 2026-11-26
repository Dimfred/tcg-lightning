<script lang="ts">
  import { Dialog } from "bits-ui";
  import { X } from "lucide-svelte";

  let {
    src,
    srcSm = "",
    srcMd = "",
    alt,
    class: className = "",
    width,
    height,
    eager = false,
    sizes = "(max-width: 768px) 100vw, 1280px",
    imgClass = "w-full rounded-lg border border-border",
  }: {
    src: string;
    srcSm?: string;
    srcMd?: string;
    alt: string;
    class?: string;
    width?: number;
    height?: number;
    eager?: boolean;
    sizes?: string;
    imgClass?: string;
  } = $props();

  let open = $state(false);
</script>

<Dialog.Root bind:open>
  <Dialog.Trigger
    class="cursor-zoom-in {className}"
    aria-label="View full size: {alt}"
  >
    <img
      {src}
      srcset={srcSm
        ? `${srcSm} 768w, ${srcMd ? `${srcMd} 1600w, ` : ""}${src} ${width ?? 1280}w`
        : undefined}
      sizes={srcSm ? sizes : undefined}
      {alt}
      {width}
      {height}
      class={imgClass}
      loading={eager ? "eager" : "lazy"}
      fetchpriority={eager ? "high" : undefined}
    />
  </Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Overlay class="fixed inset-0 z-50 bg-black/90" />
    <Dialog.Content
      class="fixed inset-0 z-50 flex items-center justify-center"
      onclick={(event) => {
        if (event.target === event.currentTarget) open = false;
      }}
    >
      <Dialog.Title class="sr-only">{alt}</Dialog.Title>
      <Dialog.Close
        class="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
        aria-label="Close"
      >
        <X class="size-6" />
      </Dialog.Close>
      <img
        {src}
        {alt}
        {width}
        {height}
        class="max-h-[90vh] max-w-[90vw] object-contain"
      />
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
