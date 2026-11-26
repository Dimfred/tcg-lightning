export type GitHubReleaseAsset = {
  name: string;
  browser_download_url: string;
};

export type GitHubRelease = {
  tag_name: string;
  name: string;
  body: string;
  published_at: string;
  html_url: string;
  prerelease: boolean;
  assets: GitHubReleaseAsset[];
};

export type ReleaseChannel = "production" | "staging";

export function findAssetUrl(
  release: GitHubRelease | undefined,
  suffix: RegExp,
): string | undefined {
  return release?.assets.find((asset) => suffix.test(asset.name))
    ?.browser_download_url;
}
