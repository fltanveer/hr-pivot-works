import { ClosingRing, Faq, ServiceGrid, Steps } from "@/components/v5/sections";
import { BookBtn, PageHero, SectionHead } from "@/components/v5/ui";
import { IMG } from "@/content/v5";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Listening and workforce insight, AI and workflow transformation, leadership and people advisory, ownership transitions and global workforce advice.",
  path: "/services",
});

export default function V5Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        claim="Seven ways in."
        proof="One point of contact."
        lead="One immediate issue, an independent assessment, a project or ongoing advice. You choose what you need."
        image={IMG.workshop}
        pins={[
          { label: "Hourly, project or retainer", mark: "$", color: "#aaebed", style: { top: "8%", left: "-4%" } },
          { label: "First call is complimentary", mark: "30", color: "#e3d6f5", style: { bottom: "8%", right: "-3%" } },
        ]}
      >
        <BookBtn />
      </PageHero>
      <section className="pb-[clamp(80px,10vw,150px)]" aria-label="All services">
        <div className="wrap">
          <ServiceGrid priority />
        </div>
      </section>
      <section className="sec s-mist" aria-labelledby="steps-title">
        <div className="wrap">
          <SectionHead id="steps-title" eyebrow="How I work" claim="Six steps." proof="Use only what you need." />
          <div className="mt-14">
            <Steps />
          </div>
        </div>
      </section>
      <Faq indexes={[6, 7, 4]} claim="How it works," proof="what it costs." />
      <ClosingRing />
    </>
  );
}
