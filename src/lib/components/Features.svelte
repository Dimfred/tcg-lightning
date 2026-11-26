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
    text={[
      "The full Scryfall syntax, running on your machine. Results update while you type, also offline.",
      "Hover a card to see it large, and set the art you prefer for each card.",
    ]}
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
    text={[
      "Drag and resize the panels, keep decks open as tabs, add subversions and notes. Every deck is checked against its format.",
      "EDHREC synergies and Commander Spellbook combos sit right next to the deck you are building.",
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
    text={[
      "Import your ManaBox CSV export. Watched files are imported again whenever they change.",
      "Compare a deck with your collection to see which cards you own and which are missing.",
    ]}
    shot={{
      name: "collection-compare",
      alt: "Collection compared with a commander deck, owned cards highlighted and missing ones greyed out",
      width: 2880,
      height: 1800,
    }}
  />
  <FeatureSection
    id="features-sync"
    heading="Accounts and sync"
    text={[
      "An account is optional, as a guest everything works offline. With an account your decks, notes, collections and shortcuts sync between your devices.",
      "Add friends to see their collections. The app updates itself on Windows, macOS and Linux.",
    ]}
    shot={{
      name: "library",
      alt: "Library with commander, duel commander and brawl decks grouped by format",
      width: 2880,
      height: 1800,
      frameClass: "md:aspect-[4/3]",
      imgClass: "md:w-[154%]",
    }}
  />
  <FeatureSection
    id="features-import-export"
    heading="Import and export"
    text={[
      "Bring your decks from other apps, the exact printings are kept. Export them again whenever you want.",
    ]}
  >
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
