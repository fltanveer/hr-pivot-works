import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LatestPosts } from "@/components/v4/sections";
import { BookPill, More, Rich } from "@/components/v4/ui";
import { POSTS, coverFor, formatDate, getPost, type PostBlock } from "@/content/posts";
import { SITE } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/v4/insights/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.description, path: `/insights/${p.slug}`, type: "article", publishedTime: p.published });
}

/** Consecutive list items become one list. */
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

export default function V4Post(props: PageProps<"/v4/insights/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Content params={props.params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/v4/insights/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  return (
    <article>
      <header className="s-bg pt-16 md:pt-24">
        <div className="wrap max-w-[820px]">
          <p className="t-small sub font-semibold" data-hero="">
            {p.kicker ?? p.category}
          </p>
          <h1 className="t-1 mt-3 !text-[clamp(36px,4.6vw,64px)]" data-hero="">
            {p.title}
          </h1>
          <p className="t-lead sub mt-6" data-hero="">
            {p.excerpt}
          </p>
          <div className="mt-8 flex items-center gap-4 border-t border-[var(--line)] pt-6" data-hero="">
            <Image src="/people/prue-sinclair.webp" alt="" width={96} height={96} className="size-11 rounded-full object-cover" />
            <div className="t-small">
              <p className="font-semibold">{SITE.founderShort}</p>
              <p className="sub">
                {formatDate(p.published)} · {p.minutes} min read
              </p>
            </div>
          </div>
        </div>
        <div className="wrap-wide mt-12">
          <div className="overflow-hidden rounded-r">
            <Image src={coverFor(p.slug)} alt="" width={1024} height={576} loading="eager" sizes="(min-width: 1260px) 1260px, 100vw" className="aspect-[16/9] w-full object-cover" data-zoom="" />
          </div>
        </div>
      </header>
      <div className="s-bg sec">
        <div className="article wrap max-w-[700px]">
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
            if (b.t === "h2")
              return (
                <h2 key={i}>
                  <Rich text={b.x} />
                </h2>
              );
            if (b.t === "h3")
              return (
                <h3 key={i}>
                  <Rich text={b.x} />
                </h3>
              );
            if (b.t === "blockquote")
              return (
                <blockquote key={i}>
                  <Rich text={b.x} />
                </blockquote>
              );
            return (
              <p key={i}>
                <Rich text={b.x} />
              </p>
            );
          })}
          <div className="!mt-14 flex flex-wrap items-center gap-6 border-t border-[var(--line)] pt-8">
            <BookPill />
            <More href="/insights">All articles</More>
          </div>
        </div>
      </div>
      <section className="s-gray sec" aria-labelledby="more-title">
        <div className="wrap">
          <h2 id="more-title" className="t-2" data-fade="">
            Keep reading.
          </h2>
          <div className="mt-10">
            <LatestPosts exclude={p.slug} />
          </div>
        </div>
      </section>
    </article>
  );
}
