import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment, Suspense } from "react";
import { ClosingRing, LatestPosts } from "@/components/v5/sections";
import { BookBtn, Chip, More, SectionHead } from "@/components/v5/ui";
import { POSTS, coverFor, formatDate, getPost, type PostBlock } from "@/content/posts";
import { SITE } from "@/content/site";
import { v5 } from "@/content/v5";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/v5/insights/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.description, path: `/insights/${p.slug}`, type: "article", publishedTime: p.published });
}

/** **bold** and [[label]](url) marks, with internal links kept inside /v5. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*.+?\*\*|\[\[.+?\]\]\(.+?\))/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2).trim()}</strong>;
        const link = part.match(/^\[\[(.+?)\]\]\((.+?)\)$/);
        if (link) {
          const href = link[2].replace(/^https:\/\/hrpivotworks\.com\/#leadership$/, "/insights").replace(/^https:\/\/hrpivotworks\.com(?=\/)/, "");
          return /^https?:/.test(href) ? (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer">
              {link[1].trim()}
            </a>
          ) : (
            <Link key={i} href={v5(href)}>
              {link[1].trim()}
            </Link>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

function group(body: PostBlock[]) {
  const out: (PostBlock | { t: "ul"; items: string[] })[] = [];
  for (const b of body) {
    const last = out[out.length - 1];
    if (b.t === "li") {
      if (last && last.t === "ul") last.items.push(b.x);
      else out.push({ t: "ul", items: [b.x] });
    } else out.push(b);
  }
  return out;
}

export default function V5Post(props: PageProps<"/v5/insights/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Content params={props.params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/v5/insights/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  return (
    <article>
      <header className="pt-40 pb-14 md:pt-48">
        <div className="wrap max-w-[980px]">
          <div className="flex flex-wrap items-center gap-3" data-rise="">
            <Chip>{p.kicker ?? p.category}</Chip>
            <span className="muted text-[14px]">
              {formatDate(p.published)} · {p.minutes} min read
            </span>
          </div>
          <h1 className="d-l mt-6" data-rise="">
            {p.title}
          </h1>
          <p className="body-l muted mt-6 !max-w-[60ch]" data-rise="">
            {p.excerpt}
          </p>
          <div className="mt-8 flex items-center gap-3" data-rise="">
            <Image src="/people/prue-sinclair.webp" alt="" width={96} height={96} className="size-11 rounded-full object-cover" />
            <p className="text-[14px]">
              <span className="block font-semibold text-[var(--ink)]">{SITE.founderShort}</span>
              <span className="muted">Founder, {SITE.name}</span>
            </p>
          </div>
        </div>
        <div className="wrap mt-12">
          <div className="photo aspect-[16/8]">
            <Image src={coverFor(p.slug)} alt="" width={1024} height={576} loading="eager" sizes="(min-width: 1320px) 1320px, 100vw" />
          </div>
        </div>
      </header>
      <div className="pb-[clamp(80px,10vw,150px)]">
        <div className="wrap">
          <div className="prose5 mx-auto">
            {group(p.body).map((b, i) => {
              if (b.t === "ul")
                return (
                  <ul key={i}>
                    {b.items.map((x) => (
                      <li key={x}>
                        <Rich text={x} />
                      </li>
                    ))}
                  </ul>
                );
              const Tag = b.t === "h2" ? "h2" : b.t === "h3" ? "h3" : b.t === "blockquote" ? "blockquote" : "p";
              return (
                <Tag key={i}>
                  <Rich text={b.x} />
                </Tag>
              );
            })}
            <div className="!mt-14 flex flex-wrap items-center gap-6 border-t border-[var(--line)] pt-10">
              <BookBtn />
              <More href="/insights">All articles</More>
            </div>
          </div>
        </div>
      </div>
      <section className="sec s-mist" aria-labelledby="more-title">
        <div className="wrap">
          <SectionHead id="more-title" eyebrow="Keep reading" claim="More from" proof="the field." />
          <div className="mt-12">
            <LatestPosts exclude={p.slug} />
          </div>
        </div>
      </section>
      <ClosingRing />
    </article>
  );
}
