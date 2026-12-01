import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Faq, Steps } from "@/components/v2/sections";
import { ServiceList } from "@/components/v2/ServiceList";
import { BookBtn, Frame, Label, Lines, PivotMark } from "@/components/v2/ui";
import { SERVICES, getService } from "@/content/services";
import { SERVICE_IMG } from "@/content/v2";
import { pageMeta } from "@/lib/seo";

// How every engagement is arranged. From the site's own answers on working together and cost.
const FACTS = [
  { term: "Who it’s for", detail: "Founders, CEOs, business owners and boards" },
  { term: "How it starts", detail: "A complimentary, confidential conversation" },
  { term: "How it’s arranged", detail: "Hourly, project-based or retainer" },
  { term: "Who you work with", detail: "Prue, directly. One point of contact" },
];

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/v2/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.name, description: s.description, path: `/services/${s.slug}` });
}

export default function V2Service(props: PageProps<"/v2/services/[slug]">) {
  return (
    <Suspense fallback={<div className="night min-h-dvh" />}>
      <Content params={props.params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/v2/services/[slug]">["params"] }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const [intro, ...body] = s.paragraphs;
  const image = SERVICE_IMG[s.slug];
  // Split the name on "&" or "," so the headline breaks where the words do.
  const lines = s.name.split(/(?<=&|,)\s+/);

  return (
    <>
      <section className="night relative overflow-hidden pt-40 md:pt-52" aria-labelledby="svc-title">
        <div className="wrap">
          <Label className="text-[var(--on-night-2)]">Service</Label>
          <Lines as="h1" id="svc-title" className="d d-xl mt-8" lines={lines} />
          <div className="mt-12 grid gap-10 pb-20 md:grid-cols-12" data-rise="">
            <p className="lede md:col-span-7">{s.tagline}</p>
            <div className="flex items-end md:col-span-4 md:col-start-9 md:justify-end">
              <BookBtn />
            </div>
          </div>
        </div>
        <Frame image={image} className="aspect-[16/9] max-h-[80vh] w-full" priority />
        <PivotMark size={220} spin className="pointer-events-none absolute top-28 -right-16 max-md:hidden" />
      </section>

      <section className="bone sec" aria-label="About this service">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="lede">{intro}</p>
            <div className="body-l mt-10 space-y-5 text-[var(--ink-2)]" data-rise="">
              {body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <dl className="self-start lg:col-span-4 lg:col-start-9">
            {FACTS.map((f) => (
              <div key={f.term} className="border-t border-[var(--line)] py-5 last:border-b" data-rise="">
                <dt className="label muted">{f.term}</dt>
                <dd className="mt-1 text-lg font-medium">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        {s.points && (
          <div className="wrap mt-28">
            <Lines className="d d-l" lines={["How I help"]} />
            <ol className="mt-12 grid gap-x-10 md:grid-cols-2">
              {s.points.map((p) => (
                <li key={p} className="flex items-start gap-5 border-t border-[var(--line)] py-6 text-xl font-medium" data-rise="">
                  <PivotMark size={16} className="mt-1.5 shrink-0" />
                  {p}
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>

      <Steps only={s.steps} title={["Where this", <span key="h" className="hl">usually starts.</span>]} />
      <Faq indexes={s.faq} />

      <section className="bone sec pt-0" aria-labelledby="more-title">
        <div className="wrap">
          <Label className="muted">More services</Label>
          <h2 id="more-title" className="sr-only">
            More services
          </h2>
          <div className="mt-10">
            <ServiceList exclude={s.slug} />
          </div>
        </div>
      </section>
    </>
  );
}
