import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment, Suspense } from "react";
import { FinalCta, PostTile } from "@/components/v3/sections";
import { Bloom, Eyebrow, More } from "@/components/v3/ui";
import { POSTS, coverFor, formatDate, getPost, type PostBlock } from "@/content/posts";
import { SITE } from "@/content/site";
import { v3 } from "@/content/v3";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/v3/insights/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.description, path: `/insights/${p.slug}`, type: "article", publishedTime: p.published });
}

/** **bold** and [[label]](url) marks, with internal links kept inside /v3. */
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
            <Link key={i} href={v3(href)}>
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

export default function V3Post(props: PageProps<"/v3/insights/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Content params={props.params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/v3/insights/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <article>
      <header className="spot grain relative overflow-clip pt-44 pb-16 md:pt-52">
        <Bloom className="-top-80 left-1/2 -translate-x-1/2" size={800} />
        <div className="wrap relative flex flex-col items-center text-center">
          <span className="badge" data-up="">
            <span className="dot amber" />
            {p.kicker ?? p.category}
          </span>
          <h1 className="disp mt-7 max-w-[20ch]" data-up="">
            {p.title}
          </h1>
          <p className="body-lg dim mt-7 max-w-[56ch]" data-up="">
            {p.excerpt}
          </p>
          <div className="mt-8 flex items-center gap-3" data-up="">
            <Image src="/people/prue-sinclair.webp" alt="" width={80} height={80} className="size-10 rounded-full object-cover" />
            <p className="text-left text-[14px]">
              <span className="block font-medium">{SITE.founderShort}</span>
              <span className="mute">
                {formatDate(p.published)} · {p.minutes} min read
              </span>
            </p>
          </div>
        </div>
        <div className="wrap relative mt-14">
          <div className="window aspect-[16/8]">
            <Image src={coverFor(p.slug)} alt="" width={1024} height={576} loading="eager" sizes="(min-width: 1280px) 1240px, 100vw" />
          </div>
        </div>
      </header>
      <div className="paper sec">
        <div className="wrap">
          <div className="prose3 mx-auto">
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
          </div>
        </div>
      </div>
      <section className="sec" aria-labelledby="more-title">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6">
            <div>
              <Eyebrow>Keep reading</Eyebrow>
              <h2 id="more-title" className="h2 mt-4">
                More from the field
              </h2>
            </div>
            <More href="/insights">All articles</More>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {more.map((x) => (
              <PostTile key={x.slug} post={x} />
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </article>
  );
}
