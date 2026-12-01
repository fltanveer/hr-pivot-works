import { Faq } from "@/components/v2/sections";
import { BookBtn, Frame, Label, Lines, PageHead } from "@/components/v2/ui";
import { STEPS } from "@/content/site";
import { HOW_FLEX, HOW_INTRO, IMG } from "@/content/v2";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How I Work: Listen, Assess, Redesign",
  description:
    "A simple six-step approach: Listen, Assess, Redesign, Lead the Change, Implement and Sustain. Practical, confidential support for CEOs and business owners.",
  path: "/how-i-work",
});

const STEP_IMG = [IMG.listen, IMG.chair, IMG.workflow, IMG.team, IMG.growth, IMG.coach];

export default function V2HowIWork() {
  return (
    <>
      <PageHead label="How I work" lines={["Listen first.", "Redesign the work.", <span key="h" className="hl">Lead the change.</span>]} lead={HOW_INTRO}>
        <BookBtn />
      </PageHead>

      <section className="bone sec" aria-label="Six steps">
        <div className="wrap">
          <Lines as="p" className="lede max-w-[28ch]" lines={["AI won’t transform your business.", "Your people will.", "Here’s how I help you get there."]} />
          <ol className="mt-24">
            {STEPS.map((s, i) => (
              <li key={s.name} className="grid items-center gap-8 border-t border-[var(--line)] py-12 md:grid-cols-12 md:py-16">
                <span className="d text-[clamp(80px,11vw,200px)] leading-[0.8] tabular-nums md:col-span-3" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="md:col-span-5">
                  <Lines as="h2" className="d d-l" lines={[i === 3 ? <span key="h" className="hl">{s.name}</span> : s.name]} />
                  <p className="body-l mt-5 text-[var(--ink-2)]" data-rise="">
                    {s.body}
                  </p>
                </div>
                <Frame image={STEP_IMG[i]} className="aspect-[4/3] rounded-[4px] md:col-span-3 md:col-start-10" sizes="(min-width: 768px) 25vw, 100vw" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="signal py-[clamp(80px,12vw,180px)]" aria-label="Flexible by design">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Label>Flexible by design</Label>
            <Lines className="d d-l mt-8" lines={["No unnecessary complexity.", "No one-size-fits-all solutions."]} />
          </div>
          <div className="body-l space-y-5 self-end md:col-span-4 md:col-start-9" data-rise="">
            <p className="font-semibold">Just experienced advice and practical action that fits your business.</p>
            {HOW_FLEX.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <Faq indexes={[6, 7, 1]} />
    </>
  );
}
