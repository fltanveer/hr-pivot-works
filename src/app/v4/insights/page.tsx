import { PostCard } from "@/components/v4/sections";
import { PageIntro } from "@/components/v4/ui";
import { POSTS } from "@/content/posts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Leadership & People Insight – From the Field",
  description:
    "Real experiences, practical insights and fresh perspectives on leadership, people and AI at work, from Prue Sinclair of HR Pivot Works.",
  path: "/insights",
});

export default function V4Insights() {
  const [lead, ...rest] = POSTS;
  return (
    <>
      <PageIntro
        eyebrow="Leadership & People Insight"
        title="From the Field."
        lead="Real experiences, practical insights and fresh perspectives on leadership, people and AI at work."
      />
      <section className="s-gray sec" aria-labelledby="latest-title">
        <div className="wrap-wide">
          <h2 id="latest-title" className="sr-only">
            Articles
          </h2>
          <PostCard post={lead} big priority />
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
