/**
 * One-time import of the bundled articles (src/content/posts.json) and their cover photos into Sanity.
 *
 *   node --env-file=.env.local scripts/import-posts.mjs
 *
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN (an Editor token) in .env.local.
 * Safe to run again: each article keeps the same ID, so a rerun replaces it rather than duplicating it.
 * Articles Prue has edited in the Studio since the import WILL be overwritten by a rerun.
 */
import { createClient } from "@sanity/client";
import { randomUUID } from "node:crypto";
import { createReadStream, existsSync, readFileSync } from "node:fs";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;
if (!projectId || !token) {
  console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local first.");
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: "2026-12-01", useCdn: false });
const posts = JSON.parse(readFileSync(new URL("../src/content/posts.json", import.meta.url), "utf8"));
const key = () => randomUUID().replace(/-/g, "").slice(0, 12);

/** "**bold** and [[label]](url)" to Portable Text spans and link definitions. */
function spans(text) {
  const children = [];
  const markDefs = [];
  for (const part of text.split(/(\*\*.+?\*\*|\[\[.+?\]\]\(.+?\))/g).filter(Boolean)) {
    const link = part.match(/^\[\[(.+?)\]\]\((.+?)\)$/);
    if (link) {
      const k = key();
      markDefs.push({ _key: k, _type: "link", href: link[2].replace(/^https:\/\/hrpivotworks\.com\/#leadership$/, "/insights#newsletter") });
      children.push({ _type: "span", _key: key(), text: link[1].trim(), marks: [k] });
    } else if (part.startsWith("**") && part.endsWith("**")) {
      children.push({ _type: "span", _key: key(), text: part.slice(2, -2), marks: ["strong"] });
    } else {
      children.push({ _type: "span", _key: key(), text: part, marks: [] });
    }
  }
  return { children, markDefs };
}

function block({ t, x }) {
  const heading = t === "h2" || t === "h3";
  const { children, markDefs } = spans(heading ? x.replace(/\*\*/g, "") : x);
  return {
    _type: "block",
    _key: key(),
    style: t === "li" || t === "p" ? "normal" : t,
    ...(t === "li" ? { listItem: "bullet", level: 1 } : {}),
    children,
    markDefs,
  };
}

for (const p of posts) {
  const file = new URL(`../public/images/covers/${p.slug}.webp`, import.meta.url);
  let coverImage;
  if (existsSync(file)) {
    const asset = await client.assets.upload("image", createReadStream(file), { filename: `${p.slug}.webp` });
    coverImage = { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt: "" };
  }
  await client.createOrReplace({
    _id: `post-${p.slug}`,
    _type: "post",
    title: p.title,
    slug: { _type: "slug", current: p.slug },
    category: p.category,
    ...(p.kicker ? { kicker: p.kicker } : {}),
    excerpt: p.excerpt,
    ...(p.description && p.description !== p.excerpt ? { description: p.description } : {}),
    publishedAt: p.published,
    ...(coverImage ? { coverImage } : {}),
    body: p.body.map(block),
  });
  console.log(`Imported: ${p.title}`);
}
console.log(`Done: ${posts.length} articles.`);
