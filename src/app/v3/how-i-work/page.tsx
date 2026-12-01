import { Faq, FinalCta } from "@/components/v3/sections";
import { Story } from "@/components/v3/Story";
import { BookBtn, Eyebrow, PageHead, Tonal } from "@/components/v3/ui";
import { HOW_FLEX, HOW_INTRO } from "@/content/v2";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How I Work: Listen, Assess, Redesign",
  description:
    "A simple six-step approach: Listen, Assess, Redesign, Lead the Change, Implement and Sustain. Practical, confidential support for CEOs and business owners.",
  path: "/how-i-work",
});

export default function V3HowIWork() {
  return (
    <>
      <PageHead eyebrow="How I work" l1="Listen first." l2="Redesign the work." lead={HOW_INTRO}>
        <BookBtn />
      </PageHead>
      <section className="sec pt-0 relative" aria-label="Six steps">
        <div className="wrap">
          <Story />
        </div>
      </section>
      <section className="paper sec" aria-labelledby="flex-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Flexible by design</Eyebrow>
            <Tonal id="flex-title" l1="No unnecessary complexity." l2="No one-size-fits-all solutions." className="disp mt-5 !text-[clamp(34px,4.2vw,60px)]" />
          </div>
          <div className="card self-end p-8 lg:col-span-4 lg:col-start-9" data-up="">
            <p className="text-[18px] font-medium">Just experienced advice and practical action that fits your business.</p>
            <div className="dim mt-4 space-y-3">
              {HOW_FLEX.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Faq indexes={[6, 7, 1]} />
      <FinalCta />
    </>
  );
}
