<script lang="ts">
  import Hero from "$lib/components/Hero.svelte";
  import Features from "$lib/components/Features.svelte";
  import DownloadSection from "$lib/components/DownloadSection.svelte";

  let { data } = $props();
</script>

<svelte:head>
  <title>TCG Lightning - Free MTG Deck Builder | Magic: The Gathering</title>
  <meta
    name="description"
    content="Free Magic: The Gathering deck builder with AI assistance, EDHREC synergies, combo detection, and offline Scryfall search. Desktop app for Windows, macOS, and Linux."
  />
  <link rel="canonical" href="https://tcg-lightning.com/" />

  <meta
    property="og:title"
    content="TCG Lightning - Free MTG Deck Builder | Magic: The Gathering"
  />
  <meta
    property="og:description"
    content="Free Magic: The Gathering deck builder with AI assistance, EDHREC synergies, combo detection, and offline Scryfall search. Desktop app for Windows, macOS, and Linux."
  />
  <meta property="og:image" content="https://tcg-lightning.com/logo_og.webp" />
  <meta property="og:url" content="https://tcg-lightning.com/" />
  <meta
    name="twitter:title"
    content="TCG Lightning - Free MTG Deck Builder | Magic: The Gathering"
  />
  <meta
    name="twitter:description"
    content="Free Magic: The Gathering deck builder with AI assistance, EDHREC synergies, combo detection, and offline Scryfall search."
  />
  <meta name="twitter:image" content="https://tcg-lightning.com/logo_og.webp" />

  {@html `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "TCG Lightning",
    applicationCategory: "GameApplication",
    operatingSystem: "Windows, macOS, Linux",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Free Magic: The Gathering deck builder with AI assistance, EDHREC synergies, combo detection, and offline Scryfall card search.",
    url: "https://tcg-lightning.com/",
    downloadUrl: "https://github.com/dimfred/tcg-lightning/releases/latest",
    softwareVersion: data.version,
    screenshot: "https://tcg-lightning.com/screenshots/overview.webp",
    author: {
      "@type": "Person",
      name: "Dimfred",
      url: "https://github.com/dimfred",
    },
  })}</script>`}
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
