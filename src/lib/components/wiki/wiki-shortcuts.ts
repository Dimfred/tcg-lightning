export type WikiShortcut = { label: string; defaults: string[] };

const SHORTCUTS: WikiShortcut[] = [
  { label: "Command palette", defaults: ["mod+p"] },
  { label: "Report bug", defaults: ["mod+shift+b"] },
  { label: "Settings", defaults: ["mod+shift+s"] },
  { label: "Previous tab", defaults: ["mod+,"] },
  { label: "Next tab", defaults: ["mod+."] },
  { label: "New deck", defaults: ["mod+n"] },
  { label: "Open deck", defaults: ["mod+o"] },
  { label: "Import deck", defaults: ["mod+i"] },
  { label: "Export deck", defaults: ["mod+e"] },
  { label: "Rename deck", defaults: ["F2"] },
  { label: "Zoom in", defaults: ["mod+=", "mod++"] },
  { label: "Zoom out", defaults: ["mod+-"] },
  { label: "New collection", defaults: ["mod+n"] },
  { label: "Focus search", defaults: ["mod+f"] },
  { label: "Close tab", defaults: ["mod+w"] },
  { label: "Toggle notes", defaults: ["mod+shift+n"] },
  { label: "Undo", defaults: ["mod+z"] },
  { label: "Redo", defaults: ["mod+y", "mod+shift+z"] },
];

const KEY_NAMES: Record<string, string> = { mod: "Ctrl", shift: "Shift" };

class WikiShortcuts {
  readonly all: readonly WikiShortcut[] = SHORTCUTS;

  keys(input: string): string {
    const parts = input.endsWith("++")
      ? [...input.slice(0, -2).split("+"), "+"]
      : input.split("+");
    return parts.map((part) => KEY_NAMES[part] ?? part.toUpperCase()).join("+");
  }
}

export const wikiShortcuts = new WikiShortcuts();
