import raw from "./posts.json";

export interface PostBlock {
  t: "p" | "h2" | "h3" | "li" | "blockquote";
  x: string;
}

export interface Post {
  slug: string;
  title: string;
  kicker: string | null;
  category: string;
  excerpt: string;
  description: string;
  published: string;
  minutes: number;
  body: PostBlock[];
}

export const POSTS = raw as Post[];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string) {
  return dateFormat.format(new Date(iso));
}

/** Cover photography: one still life per article, in the brand's navy and teal grade. */
export function coverFor(slug: string) {
  return `/images/covers/${slug}.webp`;
}
