import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Faq, FinalCta, SectionHead, ServiceGrid } from "@/components/v3/sections";
import { Story } from "@/components/v3/Story";
import { Bloom, BookBtn, Eyebrow, Tonal } from "@/components/v3/ui";
import { SERVICES, getService } from "@/content/services";
import { SERVICE_IMG } from "@/content/v3";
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

export async function generateMetadata({ params }: PageProps<"/v3/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.name, description: s.description, path: `/services/${s.slug}` });
}

export default function V3Service(props: PageProps<"/v3/services/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Content params={props.params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/v3/services/[slug]">["params"] }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const [intro, ...body] = s.paragraphs;
  const img = SERVICE_IMG[s.slug];

  return (
    <>
      <section className="spot grain relative overflow-clip pt-44 md:pt-52" aria-labelledby="svc-title">
        <Bloom className="-top-80 -right-40" size={760} />
        <div className="wrap relative grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Service</Eyebrow>
            <Tonal as="h1" id="svc-title" l1={s.name} l2={s.tagline} className="disp mt-6" />
          </div>
          <div className="flex lg:col-span-4 lg:col-start-9 lg:justify-end" data-up="">
            <BookBtn />
          </div>
        </div>
        <div className="wrap relative mt-14 pb-24">
          <div className="window aspect-[16/9] md:aspect-[16/7]">
            <Image src={img.src} alt={img.alt} width={img.w} height={img.h} loading="eager" sizes="(min-width: 1280px) 1240px, 100vw" data-zoom="" />
          </div>
        </div>
      </section>

      <section className="paper sec" aria-label="About this service">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="h2 !font-normal">{intro}</p>
            <div className="body-lg dim mt-8 space-y-5" data-up="">
              {body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <dl className="card self-start p-2 lg:col-span-4 lg:col-start-9" data-up="">
            {FACTS.map((f) => (
              <div key={f.term} className="rounded-[10px] px-4 py-4 odd:bg-[var(--paper)]">
                <dt className="mono">{f.term}</dt>
                <dd className="mt-1.5 text-[15px] font-medium">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        {s.points && (
          <div className="wrap mt-20">
            <SectionHead eyebrow="How I help" l1="What this" l2="covers." />
            <div className="mt-10 grid gap-3 md:grid-cols-2">
              {s.points.map((p, i) => (
                <div key={p} className="card flex items-start gap-4 p-5" data-up="">
                  <span className="mono mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[16px] font-medium">{p}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="sec relative" aria-labelledby="steps-title">
        <div className="wrap">
          <SectionHead id="steps-title" eyebrow="How I work" l1="Where this" l2="usually starts." />
          <div className="mt-14">
            <Story only={s.steps} />
          </div>
        </div>
      </section>

      <Faq indexes={s.faq} />

      <section className="sec" aria-labelledby="more-title">
        <div className="wrap">
          <SectionHead id="more-title" eyebrow="More services" l1="Other ways" l2="I can help." />
          <div className="mt-12">
            <ServiceGrid exclude={s.slug} />
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
