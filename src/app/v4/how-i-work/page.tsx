import Image from "next/image";
import { Faq } from "@/components/v4/sections";
import { BookPill, More, PageIntro } from "@/components/v4/ui";
import { HERO } from "@/content/home-first-copy";
import { STEPS } from "@/content/site";
import { HOW_FLEX, HOW_INTRO, STEP_IMG } from "@/content/v4";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How I Work: Listen, Assess, Redesign",
  description:
    "A simple six-step approach: Listen, Assess, Redesign, Lead the Change, Implement and Sustain. Practical, confidential support for CEOs and business owners.",
  path: "/how-i-work",
});

export default function V4HowIWork() {
  return (
    <>
      <PageIntro
        eyebrow="How I work"
        title={
          <>
            Listen first. <span className="acc">Lead the change.</span>
          </>
        }
        lead={HOW_INTRO}
      >
        <BookPill />
        <More href="/services">Services</More>
      </PageIntro>

      <section className="s-dark sec text-center" aria-label="The idea">
        <div className="wrap">
          <p className="t-1 mx-auto max-w-[18ch]" data-fade="">
            {HERO.h1[0]} <span className="acc">{HERO.h1[1]}</span>
          </p>
          <p className="t-lead sub mt-6" data-fade="">
            Here’s how I help you get there.
          </p>
        </div>
      </section>

      <section id="steps" className="s-bg sec scroll-mt-[100px]" aria-label="Six steps">
        <div className="wrap space-y-5">
          {STEPS.map((s, i) => (
            <article key={s.name} className={`tile grid items-center gap-0 md:grid-cols-2 ${i % 2 ? "tile-dark" : ""}`} data-fade="">
              <div className={`p-8 md:p-14 ${i % 2 ? "md:order-2" : ""}`}>
                <p className="num !text-[clamp(48px,5vw,72px)] opacity-25">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="t-2 mt-4">{s.name}</h2>
                <p className="t-body-l sub mt-4">{s.body}</p>
              </div>
              <div className="relative h-full min-h-[260px] overflow-hidden">
                <Image src={STEP_IMG[i].src} alt="" width={STEP_IMG[i].w} height={STEP_IMG[i].h} sizes="(min-width: 768px) 50vw, 100vw" className="cover absolute inset-0 h-full w-full object-cover" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="flexible" className="s-gray sec scroll-mt-[100px] text-center" aria-labelledby="flex-title">
        <div className="wrap">
          <h2 id="flex-title" className="t-1 mx-auto max-w-[18ch]" data-fade="">
            No unnecessary complexity. <span className="acc">No one-size-fits-all solutions.</span>
          </h2>
          <p className="t-lead mx-auto mt-6 max-w-[34ch]" data-fade="">
            Just experienced advice and practical action that fits your business.
          </p>
          <div className="t-body-l sub mx-auto mt-6 max-w-[52ch] space-y-3" data-fade="">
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
