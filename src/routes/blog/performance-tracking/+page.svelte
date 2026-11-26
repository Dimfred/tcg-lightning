<script lang="ts">
  import { resolve } from "$app/paths";
  import BlogArticle from "$lib/components/blog/BlogArticle.svelte";
</script>

<BlogArticle slug="performance-tracking">
  {#snippet lead()}Someone on Reddit asked about performance tracking. I thought
    it's a good idea, so I added it in <a href={resolve("/#download")}
      >v0.1.34</a
    >.{/snippet}

  <section>
    <h2>How It Works</h2>
    <p>
      Right now you can create Matches and Events. Events are essentially
      tournaments — a group of matches bundled together. You add your Win / Loss
      / Draw stats, and yeah, that's actually it. It's part of the statistics UI
      in the frontend.
    </p>
  </section>

  <section>
    <h2>What's Next</h2>
    <p>
      I haven't had time yet to connect it to the MTG Companion app. I still
      need to check their API and whether it's open. But if it is, I plan to
      connect it so that statistics are pulled from there automatically.
    </p>
  </section>

  <section>
    <h2>Get In Touch</h2>
    <p>
      <a
        href="https://discord.gg/vGpqEcxzRG"
        target="_blank"
        rel="noopener noreferrer">Join my Discord</a
      > — I'd love to hear from you &#x2764;
    </p>
  </section>
</BlogArticle>
