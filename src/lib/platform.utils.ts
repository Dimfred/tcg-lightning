import { findAssetUrl, type GitHubRelease } from "$lib/github-api";

export type Platform =
  | "macos"
  | "windows"
  | "linux-x64"
  | "linux-arm64"
  | "mobile"
  | "unknown";

export type Os = "windows" | "macos" | "linux";

type Arch = "x64" | "arm64";

export type Installer = { label: string; url: string; primary: boolean };

export type OsDownloads = {
  os: Os;
  name: string;
  detected: boolean;
  installers: Installer[];
};

const OSES: {
  os: Os;
  name: string;
  installers: { label: string; arch: Arch; asset: RegExp }[];
}[] = [
  {
    os: "windows",
    name: "Windows",
    installers: [
      { label: "Installer (x64)", arch: "x64", asset: /_x64-setup\.exe$/ },
      {
        label: "Installer (ARM64)",
        arch: "arm64",
        asset: /_arm64-setup\.exe$/,
      },
    ],
  },
  {
    os: "macos",
    name: "macOS",
    installers: [
      { label: "Apple silicon (.dmg)", arch: "arm64", asset: /_aarch64\.dmg$/ },
    ],
  },
  {
    os: "linux",
    name: "Linux",
    installers: [
      { label: ".deb (x64)", arch: "x64", asset: /_amd64\.deb$/ },
      { label: ".deb (ARM64)", arch: "arm64", asset: /_arm64\.deb$/ },
      { label: ".AppImage (x64)", arch: "x64", asset: /_amd64\.AppImage$/ },
      {
        label: ".AppImage (ARM64)",
        arch: "arm64",
        asset: /_aarch64\.AppImage$/,
      },
    ],
  },
];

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

  downloads(
    platform: Platform,
    release: GitHubRelease | undefined,
  ): OsDownloads[] {
    const os = this.os(platform);
    const arch: Arch =
      platform === "linux-x64" || platform === "windows" ? "x64" : "arm64";
    const downloads = OSES.map((entry) => {
      const available = entry.installers.flatMap((installer) => {
        const url = findAssetUrl(release, installer.asset);
        return url ? [{ ...installer, url }] : [];
      });
      const detected = entry.os === os;
      const primary = detected
        ? (available.find((installer) => installer.arch === arch) ??
          available[0])
        : undefined;
      return {
        os: entry.os,
        name: entry.name,
        detected,
        installers: available.map(({ label, url }) => ({
          label,
          url,
          primary: url === primary?.url,
        })),
      };
    });
    return downloads.sort((a, b) => Number(b.detected) - Number(a.detected));
  }

  private os(platform: Platform): Os | null {
    if (platform === "macos" || platform === "windows") return platform;
    if (platform === "linux-x64" || platform === "linux-arm64") return "linux";
    return null;
  }
}

export const platformUtils = new PlatformUtils();
