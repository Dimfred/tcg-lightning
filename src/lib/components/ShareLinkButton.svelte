<script lang="ts">
  import { page } from "$app/state";
  import { Share } from "lucide-svelte";

  const LABELS = {
    idle: "Send me the link",
    copied: "Link copied",
    failed: "Open tcg-lightning.com on your computer",
  };

  let { id, class: className = "" }: { id: string; class?: string } = $props();

  let state = $state<keyof typeof LABELS>("idle");

  async function share(): Promise<void> {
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
      state = "copied";
    } catch {
      state = "failed";
    }
  }
</script>

<button {id} type="button" class="cta {className}" onclick={share}>
  <Share class="size-5" aria-hidden="true" />
  <span aria-live="polite">{LABELS[state]}</span>
</button>
