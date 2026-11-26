<script lang="ts">
  import { resolve } from "$app/paths";

  const year = new Date().getFullYear();
</script>

<footer class="border-t border-line">
  <div
    class="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-8 text-small text-mist sm:flex-row sm:items-center sm:justify-between md:px-8"
  >
    <nav aria-label="Footer" class="flex flex-wrap gap-x-6 gap-y-2">
      <a href={resolve("/blog")} class="hover:text-bone">Blog</a>
      <a href={resolve("/wiki")} class="hover:text-bone">Wiki</a>
      <a
        href="https://github.com/dimfred/tcg-lightning"
        target="_blank"
        rel="noopener noreferrer"
        class="hover:text-bone">GitHub</a
      >
      <a
        href="https://discord.gg/vGpqEcxzRG"
        target="_blank"
        rel="noopener noreferrer"
        class="hover:text-bone">Discord</a
      >
      <a href={resolve("/privacy")} class="hover:text-bone">Privacy</a>
    </nav>
    <p>
      © {year} TCG Lightning. Not affiliated with Wizards of the Coast.
    </p>
  </div>
</footer>
