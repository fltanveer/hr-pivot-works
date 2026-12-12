import { HeroScene } from "@/components/iso/scenes";
import Link from "next/link";
import Image from "next/image";
import { CardWave, ClosingCta, FaqSection, ProcessSteps, SectionHead } from "@/components/sections/shared";
import { Arrow, ArrowLink, BookButton, Check, JsonLd, PageHero } from "@/components/site/ui";
import { SERVICES } from "@/content/services";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services: AI, Leadership & Workforce Advisory",
  description:
    "Confidential employee listening, AI and workflow transformation, leadership coaching and workforce advisory for founders and CEOs.",
  path: "/services",
});

const FAQ_INDEXES = [0, 3, 4, 7];

export default function ServicesPage() {
  const [lead, ...rest] = SERVICES;
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Services", path: "/services" }]), faqLd(FAQ_INDEXES)]} />
      <PageHero
        trail={[{ name: "Services" }]}
        eyebrow="Services"
        title={
          <>
            Experienced advice. Practical solutions. <em>Real results.</em>
          </>
        }
        lead="From everyday leadership challenges to major business and workforce changes, I help founders, CEOs, and business owners make better decisions, solve difficult problems, and build stronger organizations."
        figure={<HeroScene name="office" />}
      >
        <BookButton />
      </PageHero>

      <section className="section" aria-labelledby="list-title">
        <div className="container-site">
          <h2 id="list-title" className="sr-only">
            All services
          </h2>
          {/* Lead service: wide card, fixed-height photograph, the points beside it */}
          <Link href={`/services/${lead.slug}`} className="card card-link focus-card group relative isolate grid overflow-hidden bg-mist lg:grid-cols-12" data-reveal>
            <CardWave />
            <div className="p-8 md:p-10 lg:col-span-7">
              <p className="text-sm font-semibold text-teal-700">Listen first</p>
              <h3 className="display mt-3 text-3xl text-navy-900 md:text-4xl">{lead.name}</h3>
              <p className="mt-4 max-w-[52ch] text-lg text-navy-900">{lead.tagline}</p>
              <p className="mt-3 max-w-[58ch] text-navy-700">{lead.paragraphs[0]}</p>
              {lead.points && (
                <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {lead.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-navy-800">
                      <Check className="mt-1 text-teal-600" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
              <p className="link-arrow mt-8">
                About this service
                <Arrow />
              </p>
            </div>
            <div className="relative min-h-[240px] lg:col-span-5">
              <Image src={lead.image.src} alt="" fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
            </div>
          </Link>

          {/* The other six: one even grid */}
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((s) => (
              <li key={s.slug} data-reveal>
                <Link href={`/services/${s.slug}`} className="card card-link focus-card group relative isolate flex h-full flex-col overflow-hidden">
                  <CardWave />
                  <div className="relative aspect-[3/2]">
                    <Image src={s.image.src} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="display text-2xl text-navy-900">{s.name}</h3>
                    <p className="mt-3 text-navy-700">{s.short}</p>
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

      <section className="section bg-mist" aria-labelledby="how-title">
        <div className="container-site">
          <SectionHead
            id="how-title"
            eyebrow="How every engagement runs"
            title={
              <>
                One point of contact. <em>No layers of consultants.</em>
              </>
            }
            lead="When your business needs technology expertise, I bring in specialists I know and trust. You work directly with me throughout."
            aside={<ArrowLink href="/how-i-work">How I work</ArrowLink>}
          />
          <div className="mt-12">
            <ProcessSteps only={[0, 2, 4]} />
          </div>
        </div>
      </section>

      <FaqSection indexes={FAQ_INDEXES} />
      <ClosingCta />
    </>
  );
}
