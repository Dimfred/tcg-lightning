<script lang="ts">
  import { Check, Copy } from "lucide-svelte";

  const RESET_MS = 2000;

  let { command, id }: { command: string; id: string } = $props();

  let status = $state<"idle" | "copied" | "failed">("idle");
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function copy(): Promise<void> {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(command);
      status = "copied";
    } catch (error) {
      console.error("copy command failed", error);
      status = "failed";
    }
    timer = setTimeout(() => (status = "idle"), RESET_MS);
  }
</script>

<button
  {id}
  type="button"
  onclick={copy}
  class="mt-3 inline-flex max-w-full items-center gap-2 font-mono text-small text-mist hover:text-bone"
>
  <code class="truncate">{command}</code>
  {#if status === "copied"}
    <Check class="size-4 shrink-0 text-bone" aria-hidden="true" />
  {:else}
    <Copy class="size-4 shrink-0" aria-hidden="true" />
  {/if}
  <span
    class={status === "idle" ? "sr-only" : "shrink-0 text-bone"}
    aria-live="polite"
  >
    {status === "copied"
      ? "Copied"
      : status === "failed"
        ? "Copy failed"
        : "Copy command"}
  </span>
</button>
