import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { POSTS, type Post, type PostBlock } from "@/content/posts";
import { client, previewClient, urlFor } from "@/sanity/client";
import { sanityConfigured } from "@/sanity/env";

/**
 * From the Field articles, from Sanity once it is configured, otherwise from the bundled copy.
 *
 * Results are cached and tagged "posts": the Sanity webhook (/api/revalidate) clears the tag on
 * every publish, and the cache also refreshes hourly so scheduled articles appear on time.
 * In draft mode (a preview from the Studio) the cache is skipped and drafts are included.
 */

type Span = { _type: "span"; text: string; marks?: string[] };
type Block = {
  _type: "block";
  style?: string;
  listItem?: string;
  children?: Span[];
  markDefs?: { _key: string; _type: string; href?: string }[];
};
type Raw = {
  title: string;
  slug: string;
  kicker?: string;
  category?: string;
  excerpt?: string;
  description?: string;
  publishedAt?: string;
  body?: Block[];
  coverImage?: { asset?: { _ref: string }; alt?: string; hotspot?: unknown; crop?: unknown };
};

// Shown when an article has no cover image yet.
const FALLBACK_COVER = "/images/notebook.webp";

const FIELDS = `title, "slug": slug.current, kicker, category, excerpt, description, publishedAt, body, coverImage`;
// Published and due, newest first. Previews also show scheduled articles.
const LIST = `*[_type == "post" && defined(slug.current) && (publishedAt <= now() || $preview)] | order(publishedAt desc) { ${FIELDS} }`;

/** Portable Text to the site's article blocks: **bold** and [[label]](url), as the bundled articles use. */
function toBlocks(body: Block[] = []): PostBlock[] {
  const out: PostBlock[] = [];
  for (const b of body) {
    if (b._type !== "block") continue;
    const links = new Map((b.markDefs ?? []).filter((d) => d._type === "link").map((d) => [d._key, d.href ?? ""]));
    const x = (b.children ?? [])
      .map((c) => {
        const text = c.text ?? "";
        if (!text.trim()) return text;
        const link = c.marks?.map((m) => links.get(m)).find(Boolean);
        if (link) return `[[${text}]](${link})`;
        return c.marks?.includes("strong") ? `**${text}**` : text;
      })
      .join("")
      .replace(/\*\*\*\*/g, "");
    if (!x.trim()) continue;
    const t: PostBlock["t"] = b.listItem ? "li" : b.style === "h2" || b.style === "h3" || b.style === "blockquote" ? b.style : "p";
    out.push({ t, x });
  }
  return out;
}

const words = (blocks: PostBlock[]) => blocks.reduce((n, b) => n + b.x.split(/\s+/).filter(Boolean).length, 0);

function toPost(r: Raw): Post {
  const body = toBlocks(r.body);
  const excerpt = r.excerpt?.trim() ?? "";
  return {
    slug: r.slug,
    title: r.title ?? "Untitled",
    kicker: r.kicker?.trim() || null,
    category: r.category ?? "From the Field",
    excerpt,
    description: r.description?.trim() || excerpt,
    published: r.publishedAt ?? new Date().toISOString(),
    minutes: Math.max(1, Math.round(words(body) / 230)),
    body,
    cover: r.coverImage?.asset ? urlFor(r.coverImage).width(1600).fit("max").auto("format").url() : FALLBACK_COVER,
    coverAlt: r.coverImage?.alt ?? "",
    shareImage: r.coverImage?.asset ? urlFor(r.coverImage).width(1200).height(630).fit("crop").format("jpg").url() : undefined,
  };
}

export async function fetchPosts(): Promise<Post[]> {
  "use cache";
  cacheTag("posts");
  // Locally there is no webhook, so refetch within seconds to see Studio changes while testing.
  if (process.env.NODE_ENV === "development") cacheLife("seconds");
  else cacheLife("hours");
  if (!sanityConfigured) return POSTS;
  const preview = (await draftMode()).isEnabled;
  const rows = await (preview ? previewClient() : client).fetch<Raw[]>(LIST, { preview });
  return rows.map(toPost);
}

export async function fetchPost(slug: string): Promise<Post | undefined> {
  return (await fetchPosts()).find((p) => p.slug === slug);
}
