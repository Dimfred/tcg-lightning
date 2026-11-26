import type { Component } from "svelte";
import WikiAccounts from "./WikiAccounts.svelte";
import WikiCollection from "./WikiCollection.svelte";
import WikiData from "./WikiData.svelte";
import WikiDeckEditor from "./WikiDeckEditor.svelte";
import WikiImportExport from "./WikiImportExport.svelte";
import WikiSearch from "./WikiSearch.svelte";
import WikiShortcuts from "./WikiShortcuts.svelte";

export type WikiSection = { id: string; title: string; component: Component };

export const WIKI_SECTIONS: WikiSection[] = [
  { id: "card-search", title: "Search", component: WikiSearch },
  { id: "deck-editor", title: "Deck editor", component: WikiDeckEditor },
  { id: "collection", title: "Collection", component: WikiCollection },
  {
    id: "import-export",
    title: "Import and export",
    component: WikiImportExport,
  },
  { id: "accounts", title: "Accounts and sync", component: WikiAccounts },
  { id: "keyboard-shortcuts", title: "Shortcuts", component: WikiShortcuts },
  { id: "data-and-bugs", title: "Data and bugs", component: WikiData },
];
