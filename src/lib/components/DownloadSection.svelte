<script lang="ts">
  import { ExternalLink } from "lucide-svelte";
  import { marked } from "marked";
  import type { GitHubRelease, ReleaseChannel } from "$lib/github-api";
  import { platformUtils, type Platform } from "$lib/platform.utils";
  import DownloadPlatform from "./DownloadPlatform.svelte";
  import ShareLinkButton from "./ShareLinkButton.svelte";

  const RELEASES_URL = "https://github.com/dimfred/tcg-lightning/releases";

  type Props = {
    version: string;
    releases: GitHubRelease[];
    channel: ReleaseChannel;
    platform: Platform;
  };

  let { version, releases, channel, platform }: Props = $props();

  const latestRelease = $derived(releases[0]);
  const downloads = $derived(platformUtils.downloads(platform, latestRelease));
  const notesHtml = $derived(
    latestRelease?.body
      ? (marked(latestRelease.body) as string).replace(/<h1[^>]*>.*?<\/h1>/, "")
      : "",
  );
</script>

<section
  id="download"
  class="mx-auto grid max-w-[1200px] gap-8 border-t border-line px-4 py-16 md:grid-cols-[17rem_1fr] md:gap-12 md:px-8 md:py-24"
>
  <div class="max-w-[68ch]">
    <h2 class="display bolt text-h3 text-bone md:text-h2">Download</h2>
    {#if latestRelease}
      <p class="mt-4 text-mist">Version {version}</p>
    {/if}
  </div>

  <div>
    {#if !latestRelease}
      <p class="text-mist">No release is available yet.</p>
    {:else if platform === "mobile"}
      <p class="text-lead text-bone">Desktop app only (for now)</p>
      <ShareLinkButton id="download-share" class="mt-6" />
    {:else}
      <ul class="rounded-lg border border-line bg-slate px-4 md:px-6">
        {#each downloads as download (download.os)}
          <DownloadPlatform {download} staging={channel === "staging"} />
        {/each}
      </ul>
    {/if}

    {#if notesHtml}
      <details id="download-notes" class="mt-8">
        <summary class="cursor-pointer text-bone">
          What's new in {version}
        </summary>
        <div class="markdown-content mt-4 text-mist">
          {@html notesHtml}
        </div>
      </details>
    {/if}
    <a
      href={RELEASES_URL}
      target="_blank"
      rel="noopener noreferrer"
      class="mt-6 inline-flex items-center gap-2 text-mist hover:text-bone"
    >
      All releases on GitHub
      <ExternalLink class="size-4" aria-hidden="true" />
    </a>
  </div>
</section>
