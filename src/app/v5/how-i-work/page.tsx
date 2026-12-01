import { ClosingRing, Faq, Steps } from "@/components/v5/sections";
import { BookBtn, PageHero, ProofHead } from "@/components/v5/ui";
import { HOW_FLEX, HOW_INTRO } from "@/content/v2";
import { IMG } from "@/content/v5";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How I Work: Listen, Assess, Redesign",
  description:
    "A simple six-step approach: Listen, Assess, Redesign, Lead the Change, Implement and Sustain. Practical, confidential support for CEOs and business owners.",
  path: "/how-i-work",
});

export default function V5HowIWork() {
  return (
    <>
      <PageHero
        eyebrow="How I work"
        claim="Listen first."
        proof="Then redesign the work."
        lead={HOW_INTRO}
        image={IMG.listen}
        pins={[
          { label: "Confidential", mark: "1:1", color: "#aaebed", style: { top: "8%", right: "-3%" } },
          { label: "6 steps, used as needed", mark: "6", color: "#c7daf0", style: { bottom: "8%", left: "-4%" } },
        ]}
      >
        <BookBtn />
      </PageHero>
      <section className="sec s-mist" aria-label="Six steps">
        <div className="wrap">
          <Steps />
        </div>
      </section>
      <section className="sec" aria-labelledby="flex-title">
        <div className="wrap grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ProofHead id="flex-title" claim="No unnecessary complexity." proof="No one-size-fits-all." className="d-l" />
          </div>
          <div className="card-dark p-8 lg:col-span-5" data-rise="">
            <p className="title">Just experienced advice and practical action that fits your business.</p>
            <div className="mt-4 space-y-3 text-[#c7daf0]">
              {HOW_FLEX.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Faq indexes={[6, 7, 1]} />
      <ClosingRing />
    </>
  );
}
