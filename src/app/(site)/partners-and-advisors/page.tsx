import { HeroScene } from "@/components/iso/scenes";
import Image from "next/image";
import { ClosingCta, SectionHead } from "@/components/sections/shared";
import { ArrowLink, BookButton, JsonLd, PageHero } from "@/components/site/ui";
import { PEOPLE } from "@/content/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Partners and Advisors",
  description:
    "Decades of people leadership, business strategy and technology expertise, working together so your people grow stronger.",
  path: "/partners-and-advisors",
});

export default function PartnersPage() {
  const [prue, ...advisors] = PEOPLE;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Partners & Advisors", path: "/partners-and-advisors" }])} />
      <PageHero
        trail={[{ name: "Partners & Advisors" }]}
        eyebrow="Partners & advisors"
        title={
          <>
            Experienced people judgment, backed by <em>trusted technology expertise.</em>
          </>
        }
        lead="When you work with HR Pivot Works, you work directly with me. When your business needs technology expertise, I bring in specialists I know and trust, people who share my belief that technology should serve your people, not the other way around."
        figure={<HeroScene name="partners" />}
      />

      <section className="section" aria-labelledby="prue-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28" data-reveal>
              <Image
                src={prue.photo}
                alt="Prudence Sinclair, founder of HR Pivot Works"
                width={1000}
                height={1000}
                sizes="(min-width: 1024px) 400px, 100vw"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
              <BookButton label="Book a conversation" className="mt-6 w-full" />
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="eyebrow" data-reveal>
              Founder
            </p>
            <h2 id="prue-title" className="display mt-4 text-4xl md:text-5xl" data-reveal>
              {prue.name}
            </h2>
            <p className="mt-3 font-semibold text-navy-900" data-reveal>
              {prue.role}
            </p>
            <div className="mt-8 space-y-5 text-lg" data-reveal>
              {prue.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <blockquote className="display mt-10 border-l-2 border-teal-500 pl-5 text-2xl text-navy-900 md:text-3xl" data-reveal>
              Sometimes a business needs a transformation. Sometimes it needs a difficult conversation. And sometimes a founder simply needs someone
              independent who understands the business and will tell them what they need to hear.
            </blockquote>
            <div className="mt-8" data-reveal>
              <ArrowLink href="/about">More about Prue</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-mist" aria-labelledby="advisors-title">
        <div className="container-site">
          <SectionHead
            id="advisors-title"
            eyebrow="Technology & process advisors"
            title={
              <>
                The right skills, <em>without layers of consultants.</em>
              </>
            }
            lead="You get one point of contact throughout."
          />
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {advisors.map((a) => (
              <li key={a.slug} className="card flex flex-col p-6 md:p-8" data-reveal>
                <Image src={a.photo} alt="" width={96} height={96} className="h-24 w-24 rounded-full object-cover" />
                <h3 className="display mt-6 text-3xl">{a.name}</h3>
                <p className="mt-1 text-sm font-semibold text-teal-700">{a.role}</p>
                <div className="mt-5 space-y-4 text-navy-700">
                  {a.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
