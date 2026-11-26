<script lang="ts">
  import FeatureSection from "./FeatureSection.svelte";

  const FORMATS = [
    {
      label: "Import",
      names: [
        "Archidekt CSV",
        "Cockatrice",
        "MTGO",
        "Plain text, also Moxfield and Arena exports",
      ],
    },
    {
      label: "Export",
      names: ["Arena", "Archidekt CSV", "Cockatrice", "Plain text"],
    },
  ];
</script>

<div id="features" class="border-t border-line">
  <FeatureSection
    id="features-search"
    heading="Card search"
    points={["Search with the full Scryfall syntax", "Works offline"]}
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
  <FeatureSection id="features-import-export" heading="Import and export">
    <div class="grid grid-cols-2 gap-6 md:gap-8 md:pt-2">
      {#each FORMATS as format (format.label)}
        <div>
          <h3 class="text-mist">{format.label}</h3>
          <ul class="mt-3 border-t border-line">
            {#each format.names as name (name)}
              <li class="border-b border-line py-3 text-bone md:text-lead">
                {name}
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </FeatureSection>
</div>
