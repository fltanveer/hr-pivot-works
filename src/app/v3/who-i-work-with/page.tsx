import { Audiences, FinalCta, Testimonials } from "@/components/v3/sections";
import { BookBtn, Eyebrow, PageHead, Pic, Tonal } from "@/components/v3/ui";
import { IMG } from "@/content/v3";
import { WHO_INTRO } from "@/content/v2";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Who I Work With: Founders, Business Owners, CEOs & Boards",
  description:
    "Experienced advice for founders, business owners, CEOs, family enterprises, investors and executive teams facing difficult business and people decisions.",
  path: "/who-i-work-with",
});

export default function V3Who() {
  return (
    <>
      <PageHead eyebrow="Who I work with" l1="Founders, owners, boards." l2="The people who carry the decision." lead={WHO_INTRO}>
        <BookBtn />
      </PageHead>
      <section className="sec pt-0" aria-label="Who I work with">
        <div className="wrap">
          <Audiences />
        </div>
      </section>
      <section className="paper sec" aria-labelledby="size-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Small and growing businesses</Eyebrow>
            <Tonal id="size-title" l1="5 employees" l2="or 200." className="disp-xl mt-5" />
            <p className="body-lg dim mt-8 max-w-[48ch]" data-up="">
              Whether you have 5 employees or 200, you face important decisions about your people, leadership, operations, and future growth. You may
              not need a full-time executive or a large consulting firm. Sometimes you simply need someone experienced who understands your challenges and
              can help you move forward.
            </p>
          </div>
          <Pic image={IMG.mentor} className="aspect-[4/3] lg:col-span-5 lg:col-start-8" sizes="(min-width: 1024px) 40vw, 100vw" />
        </div>
      </section>
      <Testimonials />
      <FinalCta />
    </>
  );
}
