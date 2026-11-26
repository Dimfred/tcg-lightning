<script lang="ts">
  import { wikiShortcuts } from "./wiki-shortcuts";
</script>

<ul>
  <li>
    The command palette, <kbd>Ctrl+P</kbd>, finds every action, including the
    ones without a button
  </li>
  <li>
    Rebind shortcuts in Settings, <kbd>Ctrl+Shift+S</kbd>, under Shortcuts:
    click one and press the new keys
  </li>
  <li>Reset a single shortcut with its X, or all of them with Reset all</li>
  <li>
    With an account your bindings sync, separately for macOS and Windows / Linux
  </li>
</ul>

<table id="wiki-shortcuts-table">
  <thead>
    <tr
      ><th>Action</th><th
        >Default, <kbd>Ctrl</kbd> is <kbd>Cmd</kbd> on macOS</th
      ></tr
    >
  </thead>
  <tbody>
    {#each wikiShortcuts.all as shortcut (shortcut.label)}
      <tr>
        <td class="text-bone">{shortcut.label}</td>
        <td>
          {#each shortcut.defaults as input, index (input)}
            {#if index > 0}<span> or </span>{/if}<kbd
              >{wikiShortcuts.keys(input)}</kbd
            >
          {/each}
        </td>
      </tr>
    {/each}
  </tbody>
</table>
