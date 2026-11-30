<script lang="ts">
  import { page } from "$app/state";
  import { Share } from "lucide-svelte";

  let { id, class: className = "" }: { id: string; class?: string } = $props();

  let status = $state<"idle" | "copied" | "failed">("idle");

  const label = $derived(
    status === "copied"
      ? "Link copied"
      : status === "failed"
        ? `Open ${page.url.host} on your computer`
        : "Send me the link",
  );

  async function share(): Promise<void> {
    const url = page.url.origin;
    if (navigator.share) {
      try {
        await navigator.share({ title: "TCG Lightning", url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
        console.error("share link failed", error);
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      status = "copied";
    } catch (error) {
      console.error("copy link failed", error);
      status = "failed";
    }
  }
</script>

<button {id} type="button" class="cta {className}" onclick={share}>
  <Share class="size-5" aria-hidden="true" />
  <span aria-live="polite">{label}</span>
</button>
