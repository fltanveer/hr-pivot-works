import { Audiences, Quotes } from "@/components/v4/sections";
import { BookPill, More, PageIntro, Pic } from "@/components/v4/ui";
import { IMG, WHO_INTRO } from "@/content/v4";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Who I Work With: Founders, Business Owners, CEOs & Boards",
  description:
    "Experienced advice for founders, business owners, CEOs, family enterprises, investors and executive teams facing difficult business and people decisions.",
  path: "/who-i-work-with",
});

export default function V4Who() {
  return (
    <>
      <PageIntro
        eyebrow="Who I work with"
        title={
          <>
            Founders, owners, CEOs <span className="acc">and boards.</span>
          </>
        }
        lead={WHO_INTRO}
      >
        <BookPill />
        <More href="/services">Services</More>
      </PageIntro>
      <section className="s-gray sec" aria-label="Who I work with">
        <div className="wrap">
          <Audiences />
        </div>
      </section>
      <section className="s-dark sec" aria-labelledby="size-title">
        <div className="wrap grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="t-eyebrow sub" data-fade="">
              Small and growing businesses
            </p>
            <h2 id="size-title" className="t-1 mt-3" data-fade="">
              5 people <span className="acc">or 200.</span>
            </h2>
            <p className="t-body-l sub mt-6" data-fade="">
              Whether you have 5 employees or 200, you face important decisions about your people, leadership, operations, and future growth. You may not
              need a full-time executive or a large consulting firm. Sometimes you simply need someone experienced who understands your challenges and can
              help you move forward.
            </p>
          </div>
          <Pic image={IMG.chair} className="aspect-[4/5]" zoom sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      </section>
      <Quotes />
    </>
  );
}
