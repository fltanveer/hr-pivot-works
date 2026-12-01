import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Faq, ServiceBento, StepsRail } from "@/components/v4/sections";
import { BookPill, More, Pic } from "@/components/v4/ui";
import { SERVICES, getService } from "@/content/services";
import { FACTS, SERVICE_IMG } from "@/content/v4";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/v4/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.name, description: s.description, path: `/services/${s.slug}` });
}

export default function V4Service(props: PageProps<"/v4/services/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Content params={props.params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/v4/services/[slug]">["params"] }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const [intro, ...body] = s.paragraphs;
  const img = SERVICE_IMG[s.slug];
  return (
    <>
      <section className="s-bg pt-16 pb-12 text-center md:pt-24" aria-labelledby="svc-title">
        <div className="wrap">
          <p className="t-eyebrow sub" data-hero="">
            Service
          </p>
          <h1 id="svc-title" className="t-1 mx-auto mt-3 max-w-[18ch]" data-hero="">
            {s.name}
          </h1>
          <p className="t-lead sub mx-auto mt-6 max-w-[34ch]" data-hero="">
            {s.tagline}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4" data-hero="">
            <BookPill />
            <More href="/services">All services</More>
          </div>
        </div>
      </section>
      <div className="s-bg pb-16">
        <div className="wrap-wide">
          <Pic image={img} className="aspect-[16/10] md:aspect-[16/8]" zoom priority />
        </div>
      </div>

      <section id="overview" className="s-bg scroll-mt-[100px] pt-10 pb-[clamp(88px,11vw,160px)]" aria-label="Overview">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="t-3 !text-[clamp(24px,2.6vw,34px)]" data-fade="">
              {intro}
            </p>
            <div className="t-body-l sub mt-8 space-y-5" data-fade="">
              {body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <dl className="tile self-start p-7 md:col-span-4 md:col-start-9" data-fade="">
            {FACTS.map((f, i) => (
              <div key={f.term} className={i ? "mt-5 border-t border-[var(--line)] pt-5" : ""}>
                <dt className="t-small sub">{f.term}</dt>
                <dd className="mt-1 font-semibold">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        {s.points && (
          <div className="wrap mt-24">
            <h2 className="t-2" data-fade="">
              How I help.
            </h2>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {s.points.map((p) => (
                <li key={p} className="tile p-7 text-[19px] font-medium" data-fade="">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <div id="steps" className="scroll-mt-[100px]">
        <StepsRail only={s.steps} title="Where this usually starts." />
      </div>
      <Faq indexes={s.faq} />
      <section className="s-gray sec" aria-labelledby="more-title">
        <div className="wrap-wide">
          <h2 id="more-title" className="t-2 text-center" data-fade="">
            More services.
          </h2>
          <div className="mt-12">
            <ServiceBento exclude={s.slug} />
          </div>
        </div>
      </section>
    </>
  );
}
