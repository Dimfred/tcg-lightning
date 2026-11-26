<script lang="ts">
  import { asset, resolve } from "$app/paths";
  import { blogPosts } from "$lib/blog-posts";
  import BlogDate from "$lib/components/blog/BlogDate.svelte";
</script>

<svelte:head>
  <title>MTG Deck Builder Blog - Updates & Dev Diary | TCG Lightning</title>
  <meta
    name="description"
    content="Development updates, feature deep-dives, and the journey of building a Magic: The Gathering ecosystem — from deck building to online play via XMage."
  />
  <link rel="canonical" href="https://tcg-lightning.com/blog" />

  <meta
    property="og:title"
    content="MTG Deck Builder Blog - Updates & Dev Diary | TCG Lightning"
  />
  <meta
    property="og:description"
    content="Development updates, feature deep-dives, and the journey of building a Magic: The Gathering ecosystem — from deck building to online play via XMage."
  />
  <meta property="og:image" content="https://tcg-lightning.com/logo_og.webp" />
  <meta property="og:url" content="https://tcg-lightning.com/blog" />
  <meta property="og:type" content="website" />

  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="Blog - TCG Lightning" />
  <meta
    name="twitter:description"
    content="My journey of building a Magic ecosystem."
  />
  <meta name="twitter:image" content="https://tcg-lightning.com/logo_og.webp" />

  {@html `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Blog - TCG Lightning",
    description: "My journey of building a Magic ecosystem.",
    url: "https://tcg-lightning.com/blog",
    isPartOf: {
      "@type": "WebSite",
      name: "TCG Lightning",
      url: "https://tcg-lightning.com",
    },
  })}</script>`}

  {@html `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://tcg-lightning.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://tcg-lightning.com/blog",
      },
    ],
  })}</script>`}
</svelte:head>

<div id="blog" class="mx-auto max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
  <h1 class="display bolt text-h2 text-bone md:text-h1">Blog</h1>
  <p class="mt-4 text-mist">My journey of building a Magic ecosystem.</p>

  <ul class="mt-12 border-t border-line">
    {#each blogPosts.all as post (post.slug)}
      <li class="border-b border-line">
        <a
          id="blog-post-{post.slug}"
          href={resolve(`/blog/${post.slug}`)}
          class="group grid gap-4 py-8 md:grid-cols-[20rem_1fr] md:gap-10"
        >
          <img
            src={asset(`${post.hero.image}.webp`)}
            srcset="{asset(`${post.hero.image}-sm.webp`)} 768w, {asset(
              `${post.hero.image}.webp`,
            )} 1280w"
            sizes="(min-width: 768px) 320px, 100vw"
            alt={post.title}
            class="cut-corner aspect-video w-full border border-line object-cover"
            width={post.hero.width}
            height={post.hero.height}
            loading="lazy"
          />
          <div class="max-w-[68ch] self-center">
            <BlogDate date={post.date} />
            <h2
              class="mt-1 text-lead font-semibold text-bone underline decoration-transparent underline-offset-4 group-hover:decoration-line"
            >
              {post.title}
            </h2>
            <p class="mt-2 text-mist">{post.summary}</p>
          </div>
        </a>
      </li>
    {/each}
  </ul>
</div>
