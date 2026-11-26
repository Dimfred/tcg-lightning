<script lang="ts">
  import { asset, resolve } from "$app/paths";
  import Lightbox from "$lib/components/Lightbox.svelte";
  import BlogArticle from "$lib/components/blog/BlogArticle.svelte";
</script>

<BlogArticle slug="first-release">
  {#snippet lead()}After months of development, <a href={resolve("/#download")}
      >TCG Lightning v0.1.33</a
    > the first major release is out. A fast, modern desktop app for building Magic:
    The Gathering — with EDHREC integration, Archidekt Combo Spellbook integration,
    and some AI features like deck tagging.{/snippet}

  <section>
    <h2>Why I Built This</h2>
    <p>
      My deck building workflow was scattered across multiple tools. I'd search
      for cards on Scryfall, track my decks in Cockatrice, check synergies and
      staples on EDHREC, and when I couldn't decide what to cut I'd start
      talking to an AI to figure it out. I kept thinking — why isn't all of this
      in one place? And since I love building things, I started working on TCG
      Lightning.
    </p>
  </section>

  <figure>
    <Lightbox
      src={asset("/blog-first-release/cockatrice-inspired-interface.webp")}
      srcSm={asset("/blog-first-release/cockatrice-inspired-interface-sm.webp")}
      alt="TCG Lightning deck builder interface inspired by Cockatrice"
      class="block w-full"
      imgClass="h-auto w-full rounded-lg border border-line"
      width={1920}
      height={1050}
    />
    <figcaption>Cockatrice inspired user interface.</figcaption>
  </figure>

  <section>
    <h2>What's in the First Release</h2>

    <h3>EDHREC Integration</h3>
    <p>
      TCG Lightning connects directly to the EDHREC API — synergy scores,
      inclusion rates, top cards for your commander, all available right inside
      the app.
    </p>

    <h3>Combo Detection</h3>
    <p>
      Powered by Archidekt Combo Spellbook — find combos already in your deck
      and discover what pieces you're missing.
    </p>

    <h3>Proxy Printing</h3>
    <p>
      I always used <a
        href="https://mtgprint.net"
        target="_blank"
        rel="noopener noreferrer">mtgprint.net</a
      > for proxies, but the images took forever to load. It made sense to have this
      as part of the app. Now I pick the artworks I want and print directly — no waiting
      around.
    </p>

    <h3>Collection Management</h3>
    <p>
      I love using <a
        href="https://manabox.app"
        target="_blank"
        rel="noopener noreferrer">Manabox</a
      >, and I track my collection actively there. I actually already wrote an
      application once where my friends could upload their collections and we
      could crosscheck who has what. Well, now I can do that directly in the app
      :) noice!
    </p>

    <h3>Deck Import & Export</h3>
    <p>
      Classical formats — plaintext import and export. And also Cockatrice
      import and export, so you can play directly.
    </p>

    <h3>AI Chat</h3>
    <p>
      I know a lot of people are already screaming "aehh AI slop, aehh mimimi."
      But it's still nice to have some AI features. What I use the most is the
      chat for cutting cards, or to tag my deck. I have a lot of tags — draw,
      removal, you name them. I just say "tag my deck," all the cards are
      checked by the LLM and it tags them in your style, with your tags. You can
      still decide whether it makes sense. But this saves me a lot of time. And
      to be fair, I built this for myself!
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
