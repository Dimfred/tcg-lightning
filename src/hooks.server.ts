import type { Handle } from "@sveltejs/kit";

export const handle: Handle = async ({ event, resolve }) =>
  resolve(event, {
    preload: ({ type, path }) =>
      type === "js" ||
      type === "css" ||
      (type === "font" &&
        /\/hanken-grotesk-latin-wght-normal.*\.woff2$/.test(path)),
  });
