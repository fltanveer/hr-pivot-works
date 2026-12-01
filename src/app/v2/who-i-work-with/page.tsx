import { Audiences, Testimonials } from "@/components/v2/sections";
import { BookBtn, Frame, Label, Lines, Marquee, PageHead } from "@/components/v2/ui";
import { IMG, WHO_INTRO } from "@/content/v2";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Who I Work With: Founders, Business Owners, CEOs & Boards",
  description:
    "Experienced advice for founders, business owners, CEOs, family enterprises, investors and executive teams facing difficult business and people decisions.",
  path: "/who-i-work-with",
});

export default function V2Who() {
  return (
    <>
      <PageHead label="Who I work with" lines={["Built for the", "people who", <span key="h" className="hl">carry the decision.</span>]} lead={WHO_INTRO}>
        <BookBtn />
      </PageHead>
      <div className="signal d py-6 text-[clamp(44px,7vw,120px)] leading-none">
        <Marquee items={["Founders", "Business owners", "CEOs", "Family enterprises", "Boards", "Investors", "Executive teams"]} />
      </div>
      <section className="night sec" aria-label="Who I work with">
        <div className="wrap">
          <Audiences />
        </div>
      </section>
      <section className="bone sec" aria-label="Size of business">
        <div className="wrap grid items-center gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <Label className="muted">Small and growing businesses</Label>
            <Lines className="d d-xl mt-6" lines={["5 people", "or 200."]} />
            <p className="body-l mt-8 text-[var(--ink-2)]" data-rise="">
              Whether you have 5 employees or 200, you face important decisions about your people, leadership, operations, and future growth. You may
              not need a full-time executive or a large consulting firm. Sometimes you simply need someone experienced who understands your challenges and
              can help you move forward.
            </p>
          </div>
          <Frame image={IMG.workshop} className="aspect-[4/5] rounded-[4px] md:col-span-5 md:col-start-8" sizes="(min-width: 768px) 40vw, 100vw" />
        </div>
      </section>
      <Testimonials dark />
    </>
  );
}
