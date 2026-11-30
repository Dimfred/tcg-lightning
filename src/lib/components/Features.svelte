<script lang="ts">
  import FeatureSection from "./FeatureSection.svelte";
</script>

<div id="features" class="border-t border-line">
  <FeatureSection
    id="features-search"
    heading="Card search"
    points={[
      "Search with Scryfall syntax",
      "Syntax highlighting and error help",
      "Works offline",
    ]}
    shot={{
      name: "deck-editor",
      crop: { x: 0.05, y: 0.09, w: 0.58, h: 0.77 },
      alt: "Searching for cheap mana artifacts next to a commander deck, with a large card preview on hover",
      width: 2330,
      height: 1800,
      frameClass: "md:aspect-[6/5]",
      imgClass: "md:w-[156%]",
    }}
  />
  <FeatureSection
    id="features-deck-editor"
    heading="Deck editor"
    points={[
      "Decks with subversions",
      "EDHREC integration (online)",
      "Archidekt Spellbook integration (online)",
    ]}
    shot={{
      name: "edhrec",
      crop: { x: 0.05, y: 0.05, w: 0.59, h: 0.75 },
      alt: "Deck editor with EDHREC card suggestions for the commander next to the deck list",
      width: 2330,
      height: 1800,
    }}
  />
  <FeatureSection
    id="features-collection"
    heading="Collection"
    points={[
      "Collection tracking",
      "Compare a deck against your collection",
      "Import from ManaBox CSV, auto reimport on file change",
      "Share your collection with friends",
      "Mobile scanner app coming soon",
    ]}
    shot={{
      name: "collection-compare",
      crop: { x: 0.04, y: 0.05, w: 0.545, h: 0.87 },
      alt: "Collection compared with a commander deck, owned cards highlighted and missing ones greyed out",
      width: 2880,
      height: 1800,
    }}
  />
  <FeatureSection
    id="features-proxy-printing"
    heading="Proxy printing"
    points={[
      "PDF generation for proxies",
      "Corner inpainting for clean card corners",
    ]}
    shot={{
      name: "proxies",
      crop: { x: 0.18, y: 0.105, w: 0.81, h: 0.81 },
      alt: "Print proxies dialog with an A4 sheet of nine full art cards, their corners filled in, next to the deck list",
      width: 2448,
      height: 1530,
    }}
  />
</div>
