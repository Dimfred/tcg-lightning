import { findAssetUrl, type GitHubRelease } from "$lib/github-api";

export type Platform =
  | "macos"
  | "windows"
  | "linux-x64"
  | "linux-arm64"
  | "mobile"
  | "unknown";

export type PlatformDownload = {
  label: string;
  url: string;
};

const INSTALLERS: Record<string, { name: string; asset: RegExp }> = {
  macos: { name: "macOS", asset: /_aarch64\.dmg$/ },
  windows: { name: "Windows", asset: /_x64-setup\.exe$/ },
  "linux-x64": { name: "Linux", asset: /_amd64\.deb$/ },
  "linux-arm64": { name: "Linux", asset: /_arm64\.deb$/ },
};

class PlatformUtils {
  detect(userAgent: string | null): Platform {
    if (!userAgent) return "unknown";
    if (/Android|iPhone|iPad|iPod|Mobile/i.test(userAgent)) return "mobile";
    if (/Macintosh|Mac OS X/.test(userAgent)) return "macos";
    if (/Windows/.test(userAgent)) return "windows";
    if (/Linux/.test(userAgent)) {
      return /aarch64|arm64/i.test(userAgent) ? "linux-arm64" : "linux-x64";
    }
    return "unknown";
  }

  download(
    platform: Platform,
    release: GitHubRelease | undefined,
  ): PlatformDownload | null {
    const installer = INSTALLERS[platform];
    if (!installer) return null;
    const url = findAssetUrl(release, installer.asset);
    if (!url) return null;
    return { label: `Download for ${installer.name}`, url };
  }
}

export const platformUtils = new PlatformUtils();
