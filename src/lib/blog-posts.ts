export type BlogSlug =
  | "xmage-proxy-2"
  | "xmage-proxy-1"
  | "performance-tracking"
  | "first-release";

export type BlogPost = {
  slug: BlogSlug;
  title: string;
  summary: string;
  date: string;
  crumb: string;
  seo: {
    title: string;
    headline: string;
    description: string;
    share: string;
    keywords: string;
  };
  hero: {
    image: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  related: BlogSlug[];
};

const POSTS: BlogPost[] = [
  {
    slug: "xmage-proxy-2",
    title: "From Terminal to UI",
    summary:
      "Playing actual games of Magic in TCG Lightning via XMage — with protobuf, fine-grained events, and a TypeScript client.",
    date: "2026-03-24",
    crumb: "XMage Proxy — Part 2",
    seo: {
      title:
        "From Terminal to UI — XMage Integration Progress | TCG Lightning Blog",
      headline: "From Terminal to UI — XMage Integration Progress",
      description:
        "Progress on the XMage integration for TCG Lightning — a TypeScript client, protobuf messaging, and the first playable game UI connected to an XMage server.",
      share:
        "Playing actual games of Magic in TCG Lightning via XMage — with protobuf, fine-grained events, and a TypeScript client.",
      keywords:
        "XMage, MTG online play, Magic The Gathering, TCG Lightning, open source, XMage proxy, WebSocket, protobuf, TypeScript client, deck builder",
    },
    hero: {
      image: "/blog-xmage-proxy-2/current-state-ui",
      alt: "Two TCG Lightning windows side by side playing a game of Magic against each other via XMage, with cards on the stack and mana payment prompts",
      caption:
        "Playing against myself — two TCG Lightning clients connected to the same XMage server.",
      width: 1920,
      height: 1025,
    },
    related: ["xmage-proxy-1", "first-release"],
  },
  {
    slug: "xmage-proxy-1",
    title: "Playing Magic in the Terminal",
    summary:
      "I started building a bridge between TCG Lightning and XMage — by Sunday I was playing my first round of Magic in the terminal.",
    date: "2026-03-16",
    crumb: "XMage Proxy",
    seo: {
      title: "Playing Magic in the Terminal — XMage Proxy | TCG Lightning Blog",
      headline: "Playing Magic in the Terminal — XMage Proxy",
      description:
        "I started building a bridge between TCG Lightning and XMage — a Java proxy that translates JBoss serialization to WebSocket, so a TypeScript client can talk to the XMage server.",
      share:
        "Building a bridge between TCG Lightning and XMage — playing my first round of Magic in the terminal.",
      keywords:
        "XMage, MTG online play, Magic The Gathering, TCG Lightning, open source, XMage proxy, WebSocket, deck builder",
    },
    hero: {
      image: "/blog-xmage-proxy-1/terminal-magic",
      alt: "Playing a round of Magic: The Gathering through the terminal via the XMage proxy",
      caption: "My first game of Magic in the terminal.",
      width: 1920,
      height: 985,
    },
    related: ["xmage-proxy-2", "first-release"],
  },
  {
    slug: "performance-tracking",
    title: "Performance Tracking",
    summary:
      "Someone on Reddit asked about performance tracking. I thought it's a good idea, so I added it — log matches, events, and track your win/loss/draw stats.",
    date: "2026-03-13",
    crumb: "Performance Tracking",
    seo: {
      title: "Performance Tracking in TCG Lightning | TCG Lightning Blog",
      headline: "Performance Tracking in TCG Lightning",
      description:
        "TCG Lightning v0.1.34 adds performance tracking — log your matches and events, track your win/loss/draw stats, all inside the app.",
      share:
        "Log your matches and events, track your win/loss/draw stats, all inside the app.",
      keywords:
        "MTG performance tracking, Magic The Gathering stats, match history, tournament tracker, TCG Lightning, EDH stats",
    },
    hero: {
      image: "/blog-performance-tracking/performance-ui",
      alt: "TCG Lightning performance tracking UI showing match statistics with win/loss/draw tracking",
      caption: "The statistics tab with performance tracking.",
      width: 1920,
      height: 1038,
    },
    related: ["first-release", "xmage-proxy-2"],
  },
  {
    slug: "first-release",
    title: "TCG Lightning Is Here — A New Way to Build MTG Decks",
    summary:
      "Introducing TCG Lightning v0.1.33 — a fast, modern desktop app for building Magic: The Gathering decks with EDHREC integration, AI chat, combo detection, and more.",
    date: "2026-03-11",
    crumb: "First Release",
    seo: {
      title: "First Release — A New Free MTG Deck Builder | TCG Lightning",
      headline: "First Release — A New Free MTG Deck Builder | TCG Lightning",
      description:
        "Introducing TCG Lightning v0.1.33 - a fast, modern Magic: The Gathering deck builder with EDHREC integration, AI chat, combo detection, collection management, and proxy printing.",
      share:
        "Introducing TCG Lightning - a fast, modern Magic: The Gathering deck builder with EDHREC integration, AI chat, combo detection, and more.",
      keywords:
        "MTG deck builder, Magic The Gathering, EDHREC, Commander, EDH, deck building app, TCG Lightning, proxy printing, collection manager",
    },
    hero: {
      image: "/blog-first-release/deck-overview",
      alt: "TCG Lightning deck overview showing Commander and Pauper decks with card previews",
      caption:
        "The TCG Lightning deck overview — manage all your decks at a glance.",
      width: 1920,
      height: 1043,
    },
    related: ["performance-tracking", "xmage-proxy-1"],
  },
];

class BlogPosts {
  readonly all: readonly BlogPost[] = POSTS;

  get(slug: BlogSlug): BlogPost {
    const post = POSTS.find((entry) => entry.slug === slug);
    if (!post) throw new Error(`unknown blog post: ${slug}`);
    return post;
  }
}

export const blogPosts = new BlogPosts();
