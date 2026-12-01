import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LatestPosts } from "@/components/v2/sections";
import { BookBtn, Ghost, Label, Lines, Rich } from "@/components/v2/ui";
import { POSTS, coverFor, formatDate, getPost, type PostBlock } from "@/content/posts";
import { SITE } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/v2/insights/[slug]">) {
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

export default function V2Post(props: PageProps<"/v2/insights/[slug]">) {
  return (
    <Suspense fallback={<div className="night min-h-dvh" />}>
      <Content params={props.params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/v2/insights/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  return (
    <article>
      <header className="night pt-40 md:pt-52">
        <div className="wrap">
          <Label className="text-[var(--on-night-2)]">
            {p.kicker ?? p.category} · {formatDate(p.published)} · {p.minutes} min read
          </Label>
          <Lines as="h1" className="mt-8 max-w-[22ch] text-[clamp(40px,5.4vw,96px)] leading-[0.98] font-semibold tracking-[-0.035em] text-balance" lines={[p.title]} />
          <p className="lede mt-10 max-w-[48ch] text-[var(--on-night-2)]" data-rise="">
            {p.excerpt}
          </p>
        </div>
        <div className="mt-20">
          <div className="frame aspect-[16/8]" data-expand="">
            <Image src={coverFor(p.slug)} alt="" width={1024} height={576} loading="eager" sizes="100vw" className="scale-[1.18]" data-parallax="" />
          </div>
        </div>
      </header>
      <div className="bone sec">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="flex items-center gap-4 lg:sticky lg:top-28">
              <Image src="/people/prue-sinclair.webp" alt="" width={96} height={96} className="size-14 rounded-full object-cover" />
              <div>
                <p className="font-semibold">{SITE.founderShort}</p>
                <p className="muted text-sm">Founder, {SITE.name}</p>
              </div>
            </div>
          </aside>
          <div className="prose2 lg:col-span-7 lg:col-start-5">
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
            <div className="!mt-16 flex flex-wrap items-center gap-8 border-t border-[var(--line)] pt-10">
              <BookBtn />
              <Ghost href="/insights">All articles</Ghost>
            </div>
          </div>
        </div>
      </div>
      <section className="bone sec border-t border-[var(--line)]" aria-label="More from the field">
        <div className="wrap">
          <Lines className="d d-l" lines={["Keep reading"]} />
          <div className="mt-12">
            <LatestPosts exclude={p.slug} />
          </div>
        </div>
      </section>
    </article>
  );
}
