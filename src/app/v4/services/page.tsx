import { Faq, ServiceBento, StepsRail } from "@/components/v4/sections";
import { BookPill, More, PageIntro, Pic } from "@/components/v4/ui";
import { HOW_I_HELP } from "@/content/site";
import { IMG } from "@/content/v4";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Listening and workforce insight, AI and workflow transformation, leadership and people advisory, ownership transitions and global workforce advice.",
  path: "/services",
});

export default function V4Services() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title={
          <>
            Practical help for the decisions <span className="acc">that matter most.</span>
          </>
        }
        lead="One immediate issue, an independent assessment, a project or ongoing advice. You choose what you need."
      >
        <BookPill />
        <More href="/how-i-work">How I work</More>
      </PageIntro>
      <section id="all" className="s-bg scroll-mt-[100px] pb-[clamp(88px,11vw,160px)]" aria-label="All services">
        <div className="wrap-wide">
          <ServiceBento />
        </div>
      </section>
      <section className="s-dark sec" aria-labelledby="work-title">
        <div className="wrap grid items-center gap-12 md:grid-cols-2">
          <Pic image={IMG.thread} className="aspect-[4/5]" zoom sizes="(min-width: 768px) 50vw, 100vw" />
          <div>
            <h2 id="work-title" className="t-1" data-fade="">
              Start with the work, <span className="acc">not the technology.</span>
            </h2>
            <ul className="sub mt-8 space-y-3" data-fade="">
              {HOW_I_HELP.map((h) => (
                <li key={h} className="border-t border-white/15 pt-3">
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <div id="steps" className="scroll-mt-[100px]">
        <StepsRail />
      </div>
      <Faq indexes={[6, 7, 4]} />
    </>
  );
}
