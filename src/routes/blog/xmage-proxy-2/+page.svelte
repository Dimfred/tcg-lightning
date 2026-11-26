<script lang="ts">
  import BlogArticle from "$lib/components/blog/BlogArticle.svelte";
</script>

<BlogArticle slug="xmage-proxy-2">
  {#snippet lead()}A week ago I played my first game of Magic in the terminal.
    Now I'm playing actual games in TCG Lightning — cards on the stack, paying
    mana costs, the whole thing — all driven by a TypeScript client talking to
    XMage through the proxy.{/snippet}

  <section>
    <h2>What Is XMage?</h2>
    <p>
      For those who don't know — <a
        href="https://xmage.today/"
        target="_blank"
        rel="noopener noreferrer">XMage</a
      > is a Java-based client/server that provides full Magic rules enforcement and
      an automated stack. It's open source and has been around for years. The goal
      of my integration is to let TCG Lightning connect to XMage servers so you can
      play games with proper rules enforcement directly from the app.
    </p>
  </section>

  <section>
    <h2>The Bridge So Far</h2>
    <p>
      The <a
        href="https://github.com/Dimfred/tcg-lightning-xmage-bridge"
        target="_blank"
        rel="noopener noreferrer">tcg-lightning-xmage-bridge</a
      >
      has come a long way since the last post. The proxy now handles login, lobby
      interactions, table creation & joining, and full game sessions. On the TypeScript
      side there's a callback API — you subscribe to events like
      <code>onChatMessage</code>,
      <code>onGameUpdate</code>, or
      <code>onSessionExpired</code> and get properly typed payloads back.
    </p>
  </section>

  <section>
    <h2>Rethinking Server Messages</h2>
    <p>
      There are a lot of different messages coming from the XMage server, and
      many different things the UI needs to do when they arrive. I started by
      passing the raw objects straight through to the client, but honestly the
      server messages leave a lot to wish for when it comes to building a modern
      client on top of them.
    </p>
    <p>
      So I'm now splitting them up — providing more fine-grained events that let
      a consumer handle each situation in a specific way. The client library
      supports both approaches: if you want the raw, unprocessed server events
      you can subscribe to those, but if you want something more modern and
      granular, the library breaks things up into distinct, well-typed events. I
      think this makes building a UI on top of XMage much more pleasant.
    </p>
  </section>

  <section>
    <h2>Protobuf for the Wire</h2>
    <p>
      I'm also introducing <strong>Protocol Buffers</strong> into the message layer.
      Right now messages go over the wire as JSON, which works but is verbose. Protobuf
      will shrink the transfer size and — just as importantly — let me generate types
      for both the Java proxy and the TypeScript client from a single schema. Less
      duplicated code, fewer drift bugs, one source of truth for all message types.
    </p>
  </section>

  <section>
    <h2>What's Next</h2>
    <p>
      There's still a lot to handle on the client side — properly converting all
      the remaining server messages, rendering game state changes smoothly, and
      polishing the UI. But the core loop works: I can play cards, they land on
      the stack, I can pay costs, and the game progresses. Right now I'm playing
      against myself (someone has to be my first opponent), but maybe soon I'll
      be playing against you. If you want to follow along, the
      <a
        href="https://github.com/Dimfred/tcg-lightning-xmage-bridge"
        target="_blank"
        rel="noopener noreferrer">bridge repo</a
      > is where it's all happening.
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
