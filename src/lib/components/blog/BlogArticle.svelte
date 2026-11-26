<script lang="ts">
  import { asset, resolve } from "$app/paths";
  import type { Snippet } from "svelte";
  import { blogPosts, type BlogSlug } from "$lib/blog-posts";
  import Lightbox from "$lib/components/Lightbox.svelte";
  import BlogDate from "./BlogDate.svelte";

  const SITE = "https://tcg-lightning.com";

  let {
    slug,
    lead,
    children,
  }: { slug: BlogSlug; lead: Snippet; children: Snippet } = $props();

  const post = $derived(blogPosts.get(slug));
  const url = $derived(`${SITE}/blog/${post.slug}`);
  const image = $derived(`${SITE}${post.hero.image}.webp`);
  const related = $derived(post.related.map((entry) => blogPosts.get(entry)));
  const jsonLd = $derived([
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.seo.headline,
      description: post.seo.description,
      image,
      datePublished: post.date,
      dateModified: post.date,
      author: {
        "@type": "Person",
        name: "Dimfred",
        url: "https://github.com/dimfred",
      },
      publisher: {
        "@type": "Organization",
        name: "TCG Lightning",
        url: SITE,
        logo: { "@type": "ImageObject", url: `${SITE}/logo_search.webp` },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: `${SITE}/blog`,
        },
        { "@type": "ListItem", position: 3, name: post.crumb, item: url },
      ],
    },
  ]);
</script>

<svelte:head>
  <title>{post.seo.title}</title>
  <meta name="description" content={post.seo.description} />
  <meta name="keywords" content={post.seo.keywords} />
  <link rel="canonical" href={url} />

  <meta property="og:title" content={post.seo.headline} />
  <meta property="og:description" content={post.seo.share} />
  <meta property="og:image" content={image} />
  <meta property="og:url" content={url} />
  <meta property="og:type" content="article" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={post.seo.headline} />
  <meta name="twitter:description" content={post.seo.share} />
  <meta name="twitter:image" content={image} />

  {#each jsonLd as entry (entry["@type"])}
    {@html `<script type="application/ld+json">${JSON.stringify(entry)}</script>`}
  {/each}
</svelte:head>

<article id="blog-article" class="mx-auto max-w-[46rem] px-4 py-16 md:py-24">
  <nav class="text-small text-mist" aria-label="Breadcrumb">
    <a href={resolve("/blog")} class="hover:text-bone">Blog</a>
    <span class="mx-2" aria-hidden="true">/</span>
    <span>{post.crumb}</span>
  </nav>

  <header class="mt-8">
    <BlogDate date={post.date} />
    <h1 class="display mt-2 text-h3 text-bone md:text-h2">{post.title}</h1>
    <p class="article-lead mt-4 text-mist md:text-lead">{@render lead()}</p>
  </header>

  <figure class="mt-10">
    <Lightbox
      src={asset(`${post.hero.image}.webp`)}
      srcSm={asset(`${post.hero.image}-sm.webp`)}
      alt={post.hero.alt}
      class="block w-full"
      imgClass="h-auto w-full rounded-lg border border-line"
      width={post.hero.width}
      height={post.hero.height}
      sizes="(min-width: 768px) 736px, 100vw"
      eager
    />
    <figcaption>{post.hero.caption}</figcaption>
  </figure>

  <div class="article-body mt-12">
    {@render children()}
  </div>

  <nav class="mt-16 border-t border-line pt-8" aria-label="Related posts">
    <h2 class="text-small text-mist">Related posts</h2>
    <ul class="mt-3">
      {#each related as entry (entry.slug)}
        <li class="border-b border-line">
          <a
            href={resolve(`/blog/${entry.slug}`)}
            class="block py-3 text-bone hover:text-mist">{entry.title}</a
          >
        </li>
      {/each}
    </ul>
  </nav>
</article>

<style>
  figcaption,
  .article-body :global(figcaption) {
    margin-top: 0.5rem;
    font-size: var(--text-small);
    color: var(--mist);
  }

  .article-lead :global(a),
  .article-body :global(a) {
    color: var(--bone);
    text-decoration: underline;
    text-decoration-color: var(--line);
    text-underline-offset: 0.2em;
  }

  .article-lead :global(a:hover),
  .article-body :global(a:hover) {
    text-decoration-color: var(--bone);
  }

  .article-body :global(section + section) {
    margin-top: 3rem;
  }

  .article-body :global(h2) {
    font-size: var(--text-lead);
    font-weight: 600;
    color: var(--bone);
  }

  .article-body :global(h3) {
    margin-top: 2rem;
    font-weight: 600;
    color: var(--bone);
  }

  .article-body :global(p),
  .article-body :global(ul) {
    margin-top: 1rem;
    color: var(--mist);
  }

  .article-body :global(ul) {
    list-style: disc;
    padding-left: 1.25rem;
  }

  .article-body :global(li + li) {
    margin-top: 0.5rem;
  }

  .article-body :global(figure) {
    margin: 2rem 0;
  }

  .article-body :global(code) {
    border-radius: 0.25rem;
    background: var(--slate);
    padding: 0.1em 0.35em;
    font-family: var(--font-mono);
    font-size: 0.9em;
    color: var(--bone);
  }
</style>
