import { env } from "$env/dynamic/private";
import type { ReleaseChannel } from "$lib/github-api";

export const releaseChannel: ReleaseChannel =
  env.RELEASE_CHANNEL === "staging" ? "staging" : "production";
