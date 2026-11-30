<script lang="ts">
  import type { Component } from "svelte";
  import { Download } from "lucide-svelte";
  import type { ReleaseChannel } from "$lib/github-api";
  import type { Os, OsDownloads } from "$lib/platform.utils";
  import AppleIcon from "$lib/components/icons/AppleIcon.svelte";
  import LinuxIcon from "$lib/components/icons/LinuxIcon.svelte";
  import WindowsIcon from "$lib/components/icons/WindowsIcon.svelte";
  import CopyCommand from "./CopyCommand.svelte";

  const ICONS: Record<Os, Component<{ class?: string }>> = {
    windows: WindowsIcon,
    macos: AppleIcon,
    linux: LinuxIcon,
  };
  const HINTS: Partial<Record<Os, string>> = {
    windows:
      "Windows SmartScreen may warn about the installer. Choose More info, then Run anyway.",
  };
  const PACKAGE_MANAGERS: Record<
    ReleaseChannel,
    Partial<Record<Os, string>>
  > = {
    production: {
      macos: "brew install Dimfred/tap/tcg-lightning",
      linux: "paru -Sy tcg-lightning-bin",
    },
    staging: {
      macos: "brew install Dimfred/tap/tcg-lightning-staging",
      linux: "paru -Sy tcg-lightning-staging-bin",
    },
  };

  let { download, staging }: { download: OsDownloads; staging: boolean } =
    $props();

  const Icon = $derived(ICONS[download.os]);
  const command = $derived(
    PACKAGE_MANAGERS[staging ? "staging" : "production"][download.os],
  );
</script>

<li
  id="download-{download.os}"
  class="grid gap-4 border-b border-line py-6 last:border-b-0 md:grid-cols-[15rem_1fr]"
>
  <div class="flex items-center gap-3 self-start md:h-12">
    <Icon class="size-6 text-bone" />
    <span class="text-lead text-bone">{download.name}</span>
  </div>

  <div>
    {#if download.installers.length === 0}
      <p class="text-mist md:leading-[3rem]">
        Not available in this release yet
      </p>
    {:else}
      <div class="group relative grid gap-3 sm:grid-cols-2">
        {#each download.installers as installer (installer.url)}
          <a
            href={installer.url}
            aria-describedby={HINTS[download.os]
              ? `download-${download.os}-hint`
              : undefined}
            class={installer.primary
              ? "cta justify-center px-4"
              : "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-line px-5 text-bone hover:bg-ink"}
          >
            <Download class="size-5" aria-hidden="true" />
            {installer.label}
          </a>
        {/each}
        {#if HINTS[download.os]}
          <p
            id="download-{download.os}-hint"
            role="tooltip"
            class="invisible absolute bottom-full left-0 z-10 mb-2 max-w-80 rounded-md border border-line bg-ink p-3 text-small text-mist opacity-0 shadow-lg transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
          >
            {HINTS[download.os]}
          </p>
        {/if}
      </div>
      {#if command}
        <CopyCommand {command} id="download-{download.os}-command" />
      {/if}
    {/if}
  </div>
</li>
