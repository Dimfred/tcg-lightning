import type { GitHubRelease } from "$lib/github-api";

const MIN_VERSION = "0.1.38";

class ReleaseUtils {
  version(tagName: string): string {
    return tagName.startsWith("v") ? tagName.slice(1) : tagName;
  }

  supported(releases: GitHubRelease[]): GitHubRelease[] {
    return releases.filter((release) =>
      this.atLeast(this.version(release.tag_name), MIN_VERSION),
    );
  }

  atLeast(version: string, min: string): boolean {
    const current = this.parts(version);
    const target = this.parts(min);
    if (!current || !target) return false;
    for (let i = 0; i < 3; i++) {
      if (current[i] !== target[i]) return current[i] > target[i];
    }
    return true;
  }

  private parts(version: string): number[] | null {
    const match = /^(\d+)\.(\d+)\.(\d+)/.exec(version);
    if (!match) return null;
    return match.slice(1, 4).map(Number);
  }
}

export const releaseUtils = new ReleaseUtils();
