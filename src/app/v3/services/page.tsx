import { Faq, FinalCta, SectionHead, ServiceGrid } from "@/components/v3/sections";
import { Story } from "@/components/v3/Story";
import { BookBtn, PageHead } from "@/components/v3/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Listening and workforce insight, AI and workflow transformation, leadership and people advisory, ownership transitions and global workforce advice.",
  path: "/services",
});

export default function V3Services() {
  return (
    <>
      <PageHead
        eyebrow="Services"
        l1="Practical help"
        l2="for the decisions that matter."
        lead="One immediate issue, an independent assessment, a project or ongoing advice. You choose what you need."
      >
        <BookBtn />
      </PageHead>
      <section className="sec pt-0" aria-label="All services">
        <div className="wrap">
          <ServiceGrid priority />
        </div>
      </section>
      <section className="sec relative border-t border-[var(--line)]" aria-labelledby="steps-title">
        <div className="wrap">
          <SectionHead id="steps-title" eyebrow="How I work" l1="Six steps." l2="Use only what you need." />
          <div className="mt-14">
            <Story />
          </div>
        </div>
      </section>
      <Faq indexes={[6, 7, 4]} l1="How working together" l2="actually works." />
      <FinalCta />
    </>
  );
}
