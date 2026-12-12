import { HeroScene } from "@/components/iso/scenes";
import { NewsletterForm } from "@/components/sections/Forms";
import { ClosingCta, PostCard } from "@/components/sections/shared";
import { JsonLd, PageHero } from "@/components/site/ui";
import { POSTS } from "@/content/posts";
import { SITE } from "@/content/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "From the Field: Leadership & People Insight",
  description:
    "Real experiences, practical insights and fresh perspectives on leadership, people and AI at work, from Prue Sinclair of HR Pivot Works.",
  path: "/insights",
});

export default function InsightsPage() {
  const [lead, ...rest] = POSTS;
  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "From the Field: Leadership & People Insight",
    url: `${SITE.url}/insights`,
    blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE.url}/insights/${p.slug}`, datePublished: p.published })),
  };
  return (
    <>
      <JsonLd data={[blogLd, breadcrumbLd([{ name: "From the Field", path: "/insights" }])]} />
      <PageHero
        trail={[{ name: "From the Field" }]}
        eyebrow="Leadership & People Insight"
        title={
          <>
            From <em>the Field.</em>
          </>
        }
        lead="Real experiences. Practical insights. Fresh perspectives on leadership, people and AI."
        figure={<HeroScene name="notebook" />}
      />

      <section className="section" aria-labelledby="articles-title">
        <div className="container-site">
          <h2 id="articles-title" className="sr-only">
            Articles
          </h2>
          <PostCard post={lead} large />
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <section id="newsletter" className="scroll-mt-24 pb-20 lg:pb-28" aria-labelledby="news-title">
        <div className="container-site">
          <div className="on-dark grid gap-10 rounded-2xl bg-navy-900 p-8 text-white md:p-12 lg:grid-cols-2" data-reveal>
            <div>
              <h2 id="news-title" className="display text-3xl text-white md:text-4xl">
                Leadership & People Insight, in your inbox.
              </h2>
              <p className="mt-4 max-w-[44ch] text-navy-100">
                Grounded observations on leadership, people and AI at work, written by Prue from inside real businesses.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
