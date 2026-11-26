<script lang="ts">
  import { page } from "$app/state";
  import { asset, resolve } from "$app/paths";
  import { Dialog } from "bits-ui";
  import { Menu, X } from "lucide-svelte";
  import DiscordIcon from "$lib/components/icons/DiscordIcon.svelte";

  const DISCORD_URL = "https://discord.gg/vGpqEcxzRG";

  const links = [
    { label: "Features", href: resolve("/#features"), match: null },
    { label: "Download", href: resolve("/#download"), match: null },
    { label: "FAQ", href: resolve("/#faq"), match: null },
    { label: "Wiki", href: resolve("/wiki"), match: "/wiki" },
    { label: "Blog", href: resolve("/blog"), match: "/blog" },
  ];

  let menuOpen = $state(false);

  const isActive = (match: string | null) =>
    match !== null && page.url.pathname.startsWith(match);
</script>

<header class="sticky top-0 z-50 border-b border-line bg-ink">
  <nav
    aria-label="Main"
    class="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 md:px-8"
  >
    <a href={resolve("/")} class="-m-1 p-1" aria-label="TCG Lightning home">
      <img
        src={asset("/logo_small.webp")}
        alt=""
        width="448"
        height="234"
        class="h-7 w-auto"
      />
    </a>

    <div class="hidden items-center gap-7 text-small md:flex">
      {#each links as link (link.label)}
        <a
          href={link.href}
          aria-current={isActive(link.match) ? "page" : undefined}
          class="text-mist hover:text-bone aria-[current=page]:text-bone"
          >{link.label}</a
        >
      {/each}
      <a
        href={DISCORD_URL}
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 text-mist hover:text-bone"
      >
        <DiscordIcon class="size-4" />
        Discord
      </a>
    </div>

    <Dialog.Root bind:open={menuOpen}>
      <Dialog.Trigger
        id="nav-menu-open"
        class="-mr-2 grid size-10 place-items-center text-bone md:hidden"
        aria-label="Open menu"
      >
        <Menu class="size-5" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay
          class="fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
        />
        <Dialog.Content
          id="nav-menu"
          class="fixed inset-y-0 right-0 z-50 flex w-[min(20rem,85vw)] flex-col border-l border-line bg-ink px-4 data-[state=open]:animate-in data-[state=open]:slide-in-from-right data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right"
        >
          <Dialog.Title class="sr-only">Menu</Dialog.Title>
          <div class="flex h-14 items-center justify-end">
            <Dialog.Close
              class="-mr-2 grid size-10 place-items-center text-bone"
              aria-label="Close menu"
            >
              <X class="size-5" />
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile" class="flex flex-col text-lead">
            {#each links as link (link.label)}
              <a
                href={link.href}
                aria-current={isActive(link.match) ? "page" : undefined}
                onclick={() => (menuOpen = false)}
                class="border-b border-line py-4 text-bone">{link.label}</a
              >
            {/each}
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onclick={() => (menuOpen = false)}
              class="inline-flex items-center gap-2 py-4 text-bone"
            >
              <DiscordIcon class="size-5" />
              Discord
            </a>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  </nav>
</header>
