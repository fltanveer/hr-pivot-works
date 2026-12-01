import { Audiences, ClosingRing, Stories } from "@/components/v5/sections";
import { BookBtn, PageHero, Photo, ProofHead, SectionHead } from "@/components/v5/ui";
import { WHO_INTRO } from "@/content/v2";
import { IMG } from "@/content/v5";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Who I Work With: Founders, Business Owners, CEOs & Boards",
  description:
    "Experienced advice for founders, business owners, CEOs, family enterprises, investors and executive teams facing difficult business and people decisions.",
  path: "/who-i-work-with",
});

export default function V5Who() {
  return (
    <>
      <PageHero eyebrow="Who I work with" claim="Founders, owners, boards." proof="Teams of 5 to 200." lead={WHO_INTRO}>
        <BookBtn />
      </PageHero>
      <section className="pb-[clamp(80px,10vw,150px)]" aria-label="Who I work with">
        <div className="wrap">
          <Audiences />
        </div>
      </section>
      <section className="sec s-mist" aria-labelledby="size-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProofHead id="size-title" claim="5 employees" proof="or 200." className="d-xl" />
            <p className="body-l muted mt-8" data-rise="">
              Whether you have 5 employees or 200, you face important decisions about your people, leadership, operations, and future growth. You may
              not need a full-time executive or a large consulting firm. Sometimes you simply need someone experienced who understands your challenges and
              can help you move forward.
            </p>
          </div>
          <Photo
            image={IMG.team}
            className="aspect-[4/5] lg:col-span-5 lg:col-start-8"
            sizes="(min-width: 1024px) 40vw, 100vw"
            pins={[{ label: "No full-time hire needed", mark: "✓", color: "#aaebed", style: { bottom: "8%", left: "-4%" } }]}
          />
        </div>
      </section>
      <section className="sec" aria-labelledby="stories-title">
        <div className="wrap">
          <SectionHead id="stories-title" eyebrow="Testimonials" claim="What leaders say," proof="in their own words." />
          <div className="mt-14">
            <Stories />
          </div>
        </div>
      </section>
      <ClosingRing />
    </>
  );
}
