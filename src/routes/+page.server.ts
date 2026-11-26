import type { PageServerLoad } from "./$types";
import type { GitHubRelease } from "$lib/github-api";
import { releaseChannel } from "$lib/server/release-channel";
import { platformUtils } from "$lib/platform.utils";

type CachedData = {
  releases: GitHubRelease[];
  latestVersion: string;
  timestamp: number;
};

const CACHE_DURATION = 2 * 60 * 1000; // 2 minutes
const GITHUB_API_URL =
  "https://api.github.com/repos/dimfred/tcg-lightning/releases";

let cache: CachedData | null = null;

function parseVersion(tagName: string): string {
  return tagName.startsWith("v") ? tagName.slice(1) : tagName;
}

async function fetchReleases(): Promise<{
  releases: GitHubRelease[];
  latestVersion: string;
}> {
  // Check cache
  if (cache && Date.now() - cache.timestamp < CACHE_DURATION) {
    return {
      releases: cache.releases,
      latestVersion: cache.latestVersion,
    };
  }

  try {
    const response = await fetch(`${GITHUB_API_URL}?per_page=30`, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "tcg-lightning-website",
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const allReleases = (await response.json()) as GitHubRelease[];
    const staging = releaseChannel === "staging";
    const releases = allReleases.filter(
      (release) => release.prerelease === staging,
    );

    const latestVersion =
      releases.length > 0 ? parseVersion(releases[0].tag_name) : "latest";

    // Update cache
    cache = {
      releases,
      latestVersion,
      timestamp: Date.now(),
    };

    return { releases, latestVersion };
  } catch (error) {
    console.error("Failed to fetch releases:", error);

    // Return cached data if available, even if expired
    if (cache) {
      return {
        releases: cache.releases,
        latestVersion: cache.latestVersion,
      };
    }

    return {
      releases: [],
      latestVersion: "latest",
    };
  }
}

export const load: PageServerLoad = async ({ request, setHeaders }) => {
  const { releases, latestVersion } = await fetchReleases();
  const platform = platformUtils.detect(request.headers.get("user-agent"));
  setHeaders({ vary: "User-Agent" });
  return {
    version: latestVersion,
    releases,
    channel: releaseChannel,
    platform,
    heroDownload: platformUtils.download(platform, releases[0]),
  };
};
