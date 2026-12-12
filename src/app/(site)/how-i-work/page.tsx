import { Spot } from "@/components/iso/Spot";
import { HeroScene } from "@/components/iso/scenes";
import { ClosingCta, FaqSection, SectionHead, ServiceRows, Statement } from "@/components/sections/shared";
import { ArrowLink, BookButton, JsonLd, PageHero } from "@/components/site/ui";
import { STEPS } from "@/content/site";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How I Work: Listen, Assess, Redesign",
  description:
    "A simple six-step approach: Listen, Assess, Redesign, Lead the Change, Implement and Sustain. Practical, confidential support for CEOs and business owners.",
  path: "/how-i-work",
});

const howToLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How HR Pivot Works approaches workforce and leadership change",
  step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.body })),
};

const FAQ_INDEXES = [6, 7, 5];

export default function HowIWorkPage() {
  return (
    <>
      <JsonLd data={[howToLd, faqLd(FAQ_INDEXES), breadcrumbLd([{ name: "How I Work", path: "/how-i-work" }])]} />
      <PageHero
        trail={[{ name: "How I Work" }]}
        eyebrow="How I work"
        title={
          <>
            Listen. Understand. <em>Get things done.</em>
          </>
        }
        lead="Every business is different. Some owners come to me with a specific problem. Others know something isn’t working but aren’t quite sure where to begin."
        figure={<HeroScene name="sixSteps" />}
      >
        <BookButton />
      </PageHero>

      <section className="section" aria-labelledby="start-title">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <h2 id="start-title" className="display text-4xl md:text-5xl lg:col-span-5" data-reveal>
            I start by understanding <em>what’s really happening.</em>
          </h2>
          <div className="space-y-5 text-lg lg:col-span-6 lg:col-start-7" data-reveal>
            <p>
              I start by understanding your business, your people, and what’s really happening behind the scenes. I combine experienced judgment
              with practical insight and, where useful, bring in trusted technology specialists to uncover opportunities and solve problems.
            </p>
            <p className="font-semibold text-navy-900">AI won’t transform your business. Your people will. Here’s how I help you get there.</p>
          </div>
        </div>
      </section>

      {/* The six steps, as a ruled sequence */}
      <section className="section bg-mist" aria-labelledby="steps-title">
        <div className="container-site">
          <SectionHead id="steps-title" eyebrow="The approach" title="Six steps, in order" />
          <ol className="mt-12 border-t border-line">
            {STEPS.map((s, i) => (
              <li key={s.name} className="iso-hover grid items-center gap-x-10 gap-y-4 border-b border-line py-8 md:grid-cols-12 md:py-10" data-reveal>
                <span className="display text-6xl tabular-nums text-teal-600 md:col-span-2 md:text-7xl">{String(i + 1).padStart(2, "0")}</span>
                <div className="md:col-span-7">
                  <h3 className="display text-3xl md:text-4xl">{s.name}</h3>
                  <p className="mt-3 max-w-[58ch] text-lg text-navy-700">{s.body}</p>
                </div>
                <Spot name={s.spot} className="hidden h-36 w-48 justify-self-end md:col-span-3 md:block" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Statement
        label="Principle"
        image="/images/statement-glow.webp"
        text="No unnecessary complexity. No one-size-fits-all solutions."
        emphasis="Just experienced advice and practical action that fits your business."
      />

      <section className="section" aria-labelledby="flex-title">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="flex-title" className="display text-4xl md:text-5xl" data-reveal>
              Just the help you need. <em>When you need it.</em>
            </h2>
          </div>
          <div className="space-y-5 text-lg lg:col-span-6 lg:col-start-7" data-reveal>
            <p>My approach is flexible. You don’t need to go through all six steps or commit to a lengthy engagement.</p>
            <p>
              Whether you need a confidential sounding board, help resolving a difficult leadership or employee situation, or support with a larger
              business or workforce transformation, I tailor my involvement to your needs.
            </p>
            <p className="font-semibold text-navy-900">One challenge or a bigger project. I’m here to help you move forward.</p>
            <ArrowLink href="/who-i-work-with">Who I work with</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section border-t border-line-soft" aria-labelledby="svc-title">
        <div className="container-site">
          <SectionHead id="svc-title" eyebrow="Services" title="Where the approach is applied" aside={<ArrowLink href="/services">All services</ArrowLink>} />
          <div className="mt-10">
            <ServiceRows />
          </div>
        </div>
      </section>

      <FaqSection indexes={FAQ_INDEXES} />
      <ClosingCta />
    </>
  );
}
