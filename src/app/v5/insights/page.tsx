import { ClosingRing, PostCard } from "@/components/v5/sections";
import { PageHero } from "@/components/v5/ui";
import { POSTS } from "@/content/posts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Leadership & People Insight – From the Field",
  description:
    "Real experiences, practical insights and fresh perspectives on leadership, people and AI at work, from Prue Sinclair of HR Pivot Works.",
  path: "/insights",
});

export default function V5Insights() {
  const [lead, second, ...rest] = POSTS;
  return (
    <>
      <PageHero
        eyebrow="Leadership & people insight"
        claim="Notes from"
        proof={`the field. ${POSTS.length} articles.`}
        lead="Real experiences, practical insights and fresh perspectives on leadership, people and AI at work."
      />
      <section className="pb-[clamp(80px,10vw,150px)]" aria-label="Articles">
        <div className="wrap grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <PostCard post={lead} big priority />
          </div>
          <div className="lg:col-span-4">
            <PostCard post={second} />
          </div>
        </div>
        <div className="wrap mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {rest.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
      <ClosingRing />
    </>
  );
}
