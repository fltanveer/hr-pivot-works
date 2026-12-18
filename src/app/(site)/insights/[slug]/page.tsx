import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Late } from "@/components/site/Late";
import { HeroWave } from "@/components/sections/HeroWave";
import { ClosingCta, PostCard, PostCover, SectionHead } from "@/components/sections/shared";
import { ArrowLink, Breadcrumbs, JsonLd, Rich } from "@/components/site/ui";
import { formatDate, type PostBlock } from "@/content/posts";
import { fetchPost, fetchPosts } from "@/lib/articles";
import { articleLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export async function generateStaticParams() {
  const posts = await fetchPosts();
  // At least one path is needed to prerender the page shell; an unknown slug renders the 404.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const p = await fetchPost(slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.description, path: `/insights/${p.slug}`, type: "article", publishedTime: p.published, image: p.shareImage ? { url: p.shareImage, alt: p.coverAlt || p.title } : undefined });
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

// The page shell is static; the slug resolves inside Suspense so navigation stays instant.
export default function PostPage(props: PageProps<"/insights/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Late>
        <Content params={props.params} />
      </Late>
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/insights/[slug]">["params"] }) {
  const { slug } = await params;
  const posts = await fetchPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          articleLd(post),
          breadcrumbLd([
            { name: "From the Field", path: "/insights" },
            { name: post.title, path: `/insights/${post.slug}` },
          ]),
        ]}
      />
      <article>
        <header className="relative overflow-hidden border-b border-line-soft" style={{ background: "var(--gradient-mist-wash)" }}>
          <HeroWave />
          <div className="container-site relative z-10 max-w-[980px] pb-12 pt-10 lg:pt-14">
            <Breadcrumbs trail={[{ name: "From the Field", path: "/insights" }, { name: post.title }]} />
            <p className="eyebrow mt-10 text-teal-700" data-reveal>
              {post.kicker ?? post.category}
            </p>
            <h1 className="display mt-4 text-4xl md:text-6xl" data-reveal>
              {post.title}
            </h1>
            <div className="mt-8 flex items-center gap-4" data-reveal>
              <Image src="/people/prue-sinclair.webp" alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
              <p className="text-sm text-navy-700">
                <span className="font-semibold text-navy-900">Prue Sinclair</span>
                <br />
                <time dateTime={post.published}>{formatDate(post.published)}</time>
                <span aria-hidden> · </span>
                {post.minutes} min read
              </p>
            </div>
          </div>
        </header>

        <div className="container-site max-w-[980px] pt-10">
          <PostCover post={post} alt={post.coverAlt} priority className="aspect-[21/9] rounded-2xl" />
        </div>

        <div className="container-site prose-site max-w-[760px] py-12 lg:py-16">
          {group(post.body).map((b, i) => {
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
                  <Rich text={b.x.replace(/\*\*/g, "")} />
                </h2>
              );
            if (b.t === "h3")
              return (
                <h3 key={i}>
                  <Rich text={b.x.replace(/\*\*/g, "")} />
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
          <p className="!mt-12 border-t border-line pt-6 text-base text-navy-600">
            The information in this article is provided for general informational purposes only and does not constitute legal, tax, or professional
            advice.
          </p>
        </div>
      </article>

      <section className="section bg-mist" aria-labelledby="more-title">
        <div className="container-site">
          <SectionHead id="more-title" title="More from the Field" aside={<ArrowLink href="/insights">All articles</ArrowLink>} />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
