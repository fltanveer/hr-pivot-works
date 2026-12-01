import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ClosingRing, Faq, ServiceGrid, Steps } from "@/components/v5/sections";
import { BookBtn, PageHero, SectionHead } from "@/components/v5/ui";
import { SERVICES, getService } from "@/content/services";
import { SERVICE_IMG } from "@/content/v5";
import { pageMeta } from "@/lib/seo";

// How every engagement is arranged. From the site's own answers on working together and cost.
const FACTS = [
  { term: "Who it’s for", detail: "Founders, CEOs, owners and boards" },
  { term: "How it starts", detail: "A complimentary, confidential conversation" },
  { term: "How it’s arranged", detail: "Hourly, project-based or retainer" },
  { term: "Who you work with", detail: "Prue, directly. One point of contact" },
];

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/v5/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.name, description: s.description, path: `/services/${s.slug}` });
}

export default function V5Service(props: PageProps<"/v5/services/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Content params={props.params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/v5/services/[slug]">["params"] }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const [intro, ...body] = s.paragraphs;

  return (
    <>
      <PageHero
        eyebrow="Service"
        claim={s.name}
        lead={s.tagline}
        image={SERVICE_IMG[s.slug]}
        pins={[{ label: "One point of contact", mark: "1", color: "#aaebed", style: { bottom: "8%", left: "-4%" } }]}
      >
        <BookBtn />
      </PageHero>

      <section className="sec s-mist" aria-label="About this service">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="heading !font-semibold">{intro}</p>
            <div className="body-l mt-8 space-y-5" data-rise="">
              {body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <dl className="card self-start p-2 lg:col-span-4 lg:col-start-9" data-rise="">
            {FACTS.map((f) => (
              <div key={f.term} className="rounded-[16px] px-5 py-4 odd:bg-[var(--mist)]">
                <dt className="eyebrow">{f.term}</dt>
                <dd className="mt-1.5 font-semibold text-[var(--ink)]">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        {s.points && (
          <div className="wrap mt-20">
            <SectionHead eyebrow="How I help" claim="What this" proof="covers." />
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {s.points.map((p) => (
                <li key={p} className="card flex items-start gap-4 p-5 font-semibold text-[var(--ink)]" data-rise="">
                  <span className="mt-2 size-2.5 shrink-0 rounded-[3px] bg-[var(--teal)]" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="sec" aria-labelledby="steps-title">
        <div className="wrap">
          <SectionHead id="steps-title" eyebrow="How I work" claim="Where this" proof="usually starts." />
          <div className="mt-14">
            <Steps only={s.steps} />
          </div>
        </div>
      </section>

      <Faq indexes={s.faq} />

      <section className="sec" aria-labelledby="more-title">
        <div className="wrap">
          <SectionHead id="more-title" eyebrow="More services" claim="Other ways" proof="I can help." />
          <div className="mt-12">
            <ServiceGrid exclude={s.slug} />
          </div>
        </div>
      </section>
      <ClosingRing />
    </>
  );
}
