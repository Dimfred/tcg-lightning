<script lang="ts">
  import BlogArticle from "$lib/components/blog/BlogArticle.svelte";
</script>

<BlogArticle slug="xmage-proxy-1">
  {#snippet lead()}Over the weekend I started digging into online play for TCG
    Lightning. By Sunday I was playing my first round of Magic in the terminal.{/snippet}

  <section>
    <h2>Down the Rabbit Hole</h2>
    <p>
      I first wanted to recreate the interface and style of Cockatrice for
      online play, but at some point I thought about XMage and started looking
      into it. Turns out XMage is actually fully open source — especially the
      server, which does all the rules validation. But everything is written in
      Java, and the protocol for client-server communication is basically
      serialized with Java JBoss or something like that. So I can't just attach
      a TypeScript client, which is what I'm using in TCG Lightning.
    </p>
  </section>

  <section>
    <h2>The Proxy Approach</h2>
    <p>
      I needed a way to talk to the server, so I started creating a proxy in
      Java that acts as a middleman. The proxy handles the JBoss serialization
      stuff towards the XMage server, and talks WebSocket to the client. That's
      the
      <a
        href="https://github.com/Dimfred/tcg-lightning-xmage-bridge"
        target="_blank"
        rel="noopener noreferrer">tcg-lightning-xmage-bridge</a
      > project.
    </p>
  </section>

  <section>
    <h2>What's the Plan</h2>
    <p>
      I plan to open-source the parts. If the XMage people at some point agree,
      I'd love to merge the proxy back into their project. The client library in
      TypeScript will be the first open-source part of TCG Lightning.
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
