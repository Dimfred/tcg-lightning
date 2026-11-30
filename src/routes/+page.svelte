<script lang="ts">
  import Hero from "$lib/components/Hero.svelte";
  import Features from "$lib/components/Features.svelte";
  import DownloadSection from "$lib/components/DownloadSection.svelte";

  const TITLE = "TCG Lightning - Free MTG Deck Builder | Magic: The Gathering";
  const DESCRIPTION =
    "Free Magic: The Gathering deck builder for Windows, macOS and Linux. Offline Scryfall search, EDHREC synergies, Archidekt Spellbook combos and your collection.";

  let { data } = $props();

  const softwareApplication = $derived({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "TCG Lightning",
    applicationCategory: "GameApplication",
    operatingSystem: "Windows, macOS, Linux",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: DESCRIPTION,
    featureList: [
      "Offline Scryfall card search with the full syntax",
      "Deck editor with format validation, subversions and notes",
      "EDHREC synergies and Archidekt Spellbook combos",
      "Collection import from ManaBox, compare decks with your collection",
      "Optional account that syncs decks, collections and shortcuts",
      "Import from Archidekt, Cockatrice, MTGO, Moxfield and Arena",
    ],
    url: "https://tcg-lightning.com/",
    downloadUrl: "https://tcg-lightning.com/#download",
    ...(data.version === "latest" ? {} : { softwareVersion: data.version }),
    screenshot: "https://tcg-lightning.com/screenshots/hero-search.webp",
    author: {
      "@type": "Person",
      name: "Dimfred",
      url: "https://github.com/dimfred",
    },
  });
</script>

<svelte:head>
  <title>{TITLE}</title>
  <meta name="description" content={DESCRIPTION} />
  <link rel="canonical" href="https://tcg-lightning.com/" />

  <meta property="og:title" content={TITLE} />
  <meta property="og:description" content={DESCRIPTION} />
  <meta property="og:image" content="https://tcg-lightning.com/logo_og.webp" />
  <meta property="og:url" content="https://tcg-lightning.com/" />
  <meta name="twitter:title" content={TITLE} />
  <meta name="twitter:description" content={DESCRIPTION} />
  <meta name="twitter:image" content="https://tcg-lightning.com/logo_og.webp" />

  {@html `<script type="application/ld+json">${JSON.stringify(softwareApplication)}</script>`}
  {@html '<script type="application/ld+json">{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://tcg-lightning.com/"}]}</script>'}
</svelte:head>

<Hero mobile={data.platform === "mobile"} />
<Features />

<DownloadSection
  version={data.version}
  releases={data.releases}
  channel={data.channel}
  platform={data.platform}
/>
