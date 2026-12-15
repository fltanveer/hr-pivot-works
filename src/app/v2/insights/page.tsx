import { PostCard } from "@/components/v2/sections";
import { Label, Lines, PageHead } from "@/components/v2/ui";
import { POSTS } from "@/content/posts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Leadership & People Insight – From the Field",
  description:
    "Real experiences, practical insights and fresh perspectives on leadership, people and AI at work, from Prue Sinclair of HR Pivot Works.",
  path: "/insights",
});

export default function V2Insights() {
  const [lead, second, ...rest] = POSTS;
  return (
    <>
      <PageHead
        label="Leadership & People Insight"
        lines={["From", <span key="h" className="hl">the field.</span>]}
        lead="Real experiences, practical insights and fresh perspectives on leadership, people and AI at work."
      />
      <section className="bone sec" aria-labelledby="latest-title">
        <div className="wrap">
          <Label className="muted">Latest</Label>
          <h2 id="latest-title" className="sr-only">
            Latest articles
          </h2>
          <div className="mt-10 grid gap-x-10 gap-y-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <PostCard post={lead} big />
            </div>
            <div className="lg:col-span-5 lg:pt-40">
              <PostCard post={second} />
            </div>
          </div>
          <Lines className="d d-l mt-32" lines={["All articles"]} />
          <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
