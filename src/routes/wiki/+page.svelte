<script lang="ts">
  import { WIKI_SECTIONS } from "$lib/components/wiki/wiki-sections";

  const SITE = "https://tcg-lightning.com";
  const TITLE = "TCG Lightning Wiki - MTG Deck Builder Guide & Documentation";
  const SHARE_TITLE = "TCG Lightning Wiki - MTG Deck Builder Guide";
  const DESCRIPTION =
    "Guide to TCG Lightning: offline Scryfall search, deck subversions, ManaBox collection import, exact printings, sync, shortcuts and where your data lives.";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "TCG Lightning Wiki",
      description: DESCRIPTION,
      url: `${SITE}/wiki`,
      isPartOf: { "@type": "WebSite", name: "TCG Lightning", url: `${SITE}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Wiki",
          item: `${SITE}/wiki`,
        },
      ],
    },
  ];
</script>

<svelte:head>
  <title>{TITLE}</title>
  <meta name="description" content={DESCRIPTION} />
  <link rel="canonical" href="{SITE}/wiki" />

  <meta property="og:title" content={SHARE_TITLE} />
  <meta property="og:description" content={DESCRIPTION} />
  <meta property="og:url" content="{SITE}/wiki" />
  <meta property="og:image" content="{SITE}/logo_og.webp" />

  <meta name="twitter:title" content={SHARE_TITLE} />
  <meta name="twitter:description" content={DESCRIPTION} />
  <meta name="twitter:image" content="{SITE}/logo_og.webp" />

  {#each jsonLd as entry (entry["@type"])}
    {@html `<script type="application/ld+json">${JSON.stringify(entry)}</script>`}
  {/each}
</svelte:head>

{#snippet contents()}
  <ul class="text-small">
    {#each WIKI_SECTIONS as section (section.id)}
      <li>
        <a href="#{section.id}" class="block py-1.5 text-mist hover:text-bone"
          >{section.title}</a
        >
      </li>
    {/each}
  </ul>
{/snippet}

<div
  id="wiki"
  class="mx-auto max-w-[1200px] px-4 py-16 md:px-8 md:py-24 lg:grid lg:grid-cols-[13rem_1fr] lg:gap-16"
>
  <nav aria-label="Contents" class="lg:sticky lg:top-24 lg:self-start">
    <details id="wiki-contents" class="rounded-md border border-line lg:hidden">
      <summary class="cursor-pointer px-4 py-3 text-small text-bone"
        >Contents</summary
      >
      <div class="border-t border-line px-4 py-2">{@render contents()}</div>
    </details>
    <div class="hidden lg:block">{@render contents()}</div>
  </nav>

  <div class="mt-10 max-w-[46rem] lg:mt-0">
    <h1 class="display text-h2 text-bone md:text-h1">Wiki</h1>
    <p class="mt-4 text-mist md:text-lead">
      The parts of TCG Lightning you won't find by clicking around.
    </p>

    <div class="article-body mt-12">
      {#each WIKI_SECTIONS as section (section.id)}
        <section id={section.id}>
          <h2>{section.title}</h2>
          <section.component />
        </section>
      {/each}
    </div>
  </div>
</div>
