import { Faq, Steps } from "@/components/v2/sections";
import { ServiceList } from "@/components/v2/ServiceList";
import { BookBtn, Frame, Label, Lines, PageHead } from "@/components/v2/ui";
import { HOW_I_HELP } from "@/content/site";
import { IMG } from "@/content/v2";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Listening and workforce insight, AI and workflow transformation, leadership and people advisory, ownership transitions and global workforce advice.",
  path: "/services",
});

export default function V2Services() {
  return (
    <>
      <PageHead
        label="Services"
        lines={["Practical help", "for the decisions", <span key="h" className="hl">that matter most.</span>]}
        lead="One immediate issue, an independent assessment, a project or ongoing advice. You choose what you need."
      >
        <BookBtn />
      </PageHead>

      <section className="bone sec" aria-labelledby="all-title">
        <div className="wrap">
          <Label className="muted">Seven ways in</Label>
          <h2 id="all-title" className="sr-only">
            All services
          </h2>
          <div className="mt-10">
            <ServiceList />
          </div>
        </div>
      </section>

      <section className="night" aria-label="Areas of focus">
        <div className="wrap grid items-center gap-12 py-24 md:grid-cols-12">
          <Frame image={IMG.workflow} className="aspect-[3/2] rounded-[4px] md:col-span-6" sizes="(min-width: 768px) 50vw, 100vw" />
          <div className="md:col-span-5 md:col-start-8">
            <Lines className="d d-m" lines={["Start with the work,", <span key="h" className="hl">not the technology.</span>]} />
            <ul className="mt-8 space-y-3 text-[var(--on-night-2)]" data-rise="">
              {HOW_I_HELP.map((h) => (
                <li key={h}>— {h}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Steps />
      <Faq indexes={[6, 7, 4]} title={["How working", "together works."]} />
    </>
  );
}
