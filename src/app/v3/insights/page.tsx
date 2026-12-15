import { Digest, FinalCta, PostTile } from "@/components/v3/sections";
import { PageHead } from "@/components/v3/ui";
import { POSTS } from "@/content/posts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Leadership & People Insight – From the Field",
  description:
    "Real experiences, practical insights and fresh perspectives on leadership, people and AI at work, from Prue Sinclair of HR Pivot Works.",
  path: "/insights",
});

export default function V3Insights() {
  const [lead, ...rest] = POSTS;
  return (
    <>
      <PageHead
        eyebrow="Leadership & people insight"
        l1="From"
        l2="the field."
        lead="Real experiences, practical insights and fresh perspectives on leadership, people and AI at work."
      />
      <section className="sec pt-0" aria-label="Articles">
        <div className="wrap grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <PostTile post={lead} big />
          </div>
          <div className="lg:col-span-5">
            <Digest posts={rest.slice(0, 4)} title="Recent" />
          </div>
        </div>
        <div className="wrap mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rest.slice(4).map((p) => (
            <PostTile key={p.slug} post={p} />
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
