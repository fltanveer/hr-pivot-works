import { HeroScene, type SceneName } from "@/components/iso/scenes";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Late } from "@/components/site/Late";
import { CardWave, ClosingCta, FaqSection, ProcessSteps, SectionHead } from "@/components/sections/shared";
import { Arrow, ArrowLink, BookButton, Check, JsonLd, PageHero } from "@/components/site/ui";
import { SERVICES, getService } from "@/content/services";
import { CTA, TESTIMONIALS } from "@/content/site";
import { breadcrumbLd, faqLd, pageMeta, serviceLd } from "@/lib/seo";

// One isometric scene per service for the hero.
const SERVICE_SCENE: Record<string, SceneName> = {
  "listening-and-workforce-insight": "listening",
  "ai-and-workflow-transformation": "machine",
  "business-and-leadership-advisory": "maze",
  "people-and-workforce-advisory": "people",
  "leadership-coaching-and-organizational-change": "coaching",
  "business-ownership-investment-and-transition-advisory": "ownership",
  "immigration-and-global-workforce-advisory": "globe",
};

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

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.name, description: s.description, path: `/services/${s.slug}` });
}

// The page shell is static; the slug resolves inside Suspense so navigation stays instant.
export default function ServicePage(props: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Late>
        <Content params={props.params} />
      </Late>
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const [intro, ...body] = s.paragraphs;
  const quote = TESTIMONIALS[0];
  // The next three services in order, wrapping round.
  const at = SERVICES.findIndex((x) => x.slug === s.slug);
  const related = [1, 2, 3].map((n) => SERVICES[(at + n) % SERVICES.length]);

  return (
    <>
      <JsonLd
        data={[
          serviceLd(s),
          faqLd(s.faq),
          breadcrumbLd([
            { name: "Services", path: "/services" },
            { name: s.name, path: `/services/${s.slug}` },
          ]),
        ]}
      />
      <PageHero
        trail={[{ name: "Services", path: "/services" }, { name: s.name }]}
        eyebrow="Service"
        title={s.name}
        lead={s.tagline}
        figure={<HeroScene name={SERVICE_SCENE[s.slug] ?? "office"} />}
      >
        <BookButton />
        <p className="mt-3 text-sm text-navy-600">{CTA.note}</p>
      </PageHero>

      {/* Overview: the facts on the left, the substance on the right */}
      <section className="section" aria-labelledby="detail-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="detail-title" className="display text-4xl md:text-5xl" data-reveal>
              What this <em>looks like</em>
            </h2>
            <dl className="mt-10 border-t border-line" data-reveal>
              {FACTS.map((f) => (
                <div key={f.term} className="border-b border-line py-4">
                  <dt className="text-sm font-semibold text-teal-700">{f.term}</dt>
                  <dd className="mt-1 text-navy-800">{f.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-7 lg:col-start-6" data-reveal>
            <p className="display text-2xl leading-snug text-navy-900 md:text-3xl md:leading-[1.3]">{intro}</p>
            {body.length > 0 && (
              <div className="mt-8 space-y-5 text-lg">
                {body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            )}
            <div className="mt-10 flex flex-col gap-x-7 gap-y-4 sm:flex-row sm:items-center">
              <BookButton label="Book a conversation" />
              <ArrowLink href="/how-i-work">See how I work</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* How I help: one ruled grid, no sidebar */}
      {s.points && (
        <section className="section bg-mist" aria-labelledby="points-title">
          <div className="container-site">
            <SectionHead
              id="points-title"
              title={
                <>
                  How <em>I help</em>
                </>
              }
            />
            <ul className={`mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 ${s.points.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {s.points.map((p) => (
                <li key={p} className="flex flex-col gap-5 bg-white p-6 md:p-8" data-reveal>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                    <Check />
                  </span>
                  <p className="text-lg font-medium text-navy-900">{p}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Where it starts in the six steps */}
      <section className="section" aria-labelledby="steps-title">
        <div className="container-site">
          <SectionHead
            id="steps-title"
            eyebrow="Where this starts"
            title={
              <>
                Just the help you need. <em>When you need it.</em>
              </>
            }
            lead="These are the steps that matter most here. You don’t need to go through all six or commit to a lengthy engagement."
            aside={<ArrowLink href="/how-i-work">See all six steps</ArrowLink>}
          />
          <div className="mt-12">
            <ProcessSteps only={s.steps} />
          </div>
        </div>
      </section>

      {/* Proof, set large on navy */}
      <section className="on-dark bg-navy-900 py-20 text-white lg:py-28" aria-label="What leaders say">
        <figure className="container-site grid gap-10 lg:grid-cols-12" data-reveal>
          <blockquote className="display text-2xl leading-snug text-white md:text-4xl md:leading-[1.25] lg:col-span-9">
            <p>“{quote.short}”</p>
          </blockquote>
          <figcaption className="flex items-center gap-4 lg:col-span-9">
            {quote.photo && <Image src={quote.photo} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />}
            <div>
              <p className="font-semibold text-white">{quote.name}</p>
              <p className="text-sm text-navy-200">{quote.role}</p>
            </div>
          </figcaption>
        </figure>
      </section>

      <FaqSection indexes={s.faq} title={<>Questions about <em>working together.</em></>} />

      {/* Three related services as cards, not the full list again */}
      <section className="section bg-mist" aria-labelledby="more-title">
        <div className="container-site">
          <SectionHead id="more-title" title="Other services" aside={<ArrowLink href="/services">All services</ArrowLink>} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} data-reveal>
                <Link href={`/services/${r.slug}`} className="card card-link focus-card group relative isolate flex h-full flex-col overflow-hidden">
                  <CardWave />
                  <div className="relative aspect-[3/2]">
                    <Image src={r.image.src} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="display text-2xl text-navy-900">{r.name}</h3>
                    <p className="mt-3 text-navy-700">{r.short}</p>
                    <p className="link-arrow mt-auto pt-6">
                      About this service
                      <Arrow />
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
