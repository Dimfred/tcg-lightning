<script lang="ts">
  import FeatureSection from "./FeatureSection.svelte";
</script>

<div id="features" class="border-t border-line">
  <FeatureSection
    id="features-search"
    heading="Card search"
    points={["Search with Scryfall syntax", "Works offline"]}
    shot={{
      name: "deck-editor",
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
      "Commander Spellbook integration (online)",
    ]}
    shot={{
      name: "edhrec",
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
      "Import from ManaBox CSV, imported again when the file changes",
      "Share your collection with friends",
      "Mobile scanner app coming soon",
    ]}
    shot={{
      name: "collection-compare",
      alt: "Collection compared with a commander deck, owned cards highlighted and missing ones greyed out",
      width: 2880,
      height: 1800,
    }}
  />
  <FeatureSection
    id="features-proxy-printing"
    heading="Proxy printing"
    points={["Print your decks as proxies (coming soon)"]}
  />
</div>
