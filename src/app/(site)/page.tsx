import Image from "next/image";
import { NewsletterForm } from "@/components/sections/Forms";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { HeroWave } from "@/components/sections/HeroWave";
import {
  ClosingCta,
  FaqSection,
  CardWave,
  PostCard,
  ProcessSteps,
  SectionHead,
  ServiceRows,
  TestimonialsSection,
  Statement,
} from "@/components/sections/shared";
import { Arrow, ArrowLink, BookButton, Check, JsonLd } from "@/components/site/ui";
import { POSTS } from "@/content/posts";
import { CREDENTIALS, CTA, FOCUS_AREAS, HERO, NUMBERS } from "@/content/site";
import { faqLd, personLd } from "@/lib/seo";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <JsonLd data={[faqLd(), personLd]} />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-mist-wash)" }}>
        <HeroWave />
        <div className="container-site relative z-10 grid items-center gap-12 pb-24 pt-10 lg:grid-cols-12 lg:gap-6 lg:pb-32 lg:pt-16">
          <div className="lg:col-span-6">
            <p className="eyebrow text-teal-700" data-reveal>
              {HERO.eyebrow}
            </p>
            <h1 className="display mt-5 max-w-[680px] text-5xl sm:text-6xl" data-reveal>
              {HERO.h1[0]} <em className="block">{HERO.h1[1]}</em>
            </h1>
            <p className="mt-6 text-xl font-medium text-navy-900" data-reveal>
              {HERO.standfirst}
            </p>
            <p className="mt-3 max-w-[54ch] text-lg text-navy-700" data-reveal>
              {HERO.body}
            </p>
            <div className="mt-8 flex flex-col gap-x-7 gap-y-4 sm:flex-row sm:flex-wrap sm:items-center" data-reveal>
              <BookButton className="sm:whitespace-nowrap" />
              <ArrowLink href="/how-i-work">See how I work</ArrowLink>
            </div>
            <p className="mt-3 text-sm text-navy-700" data-reveal>
              {CTA.note}
            </p>
            <div className="mt-10 flex items-center gap-4 border-t border-line pt-6" data-reveal>
              <Image src="/people/prue-sinclair.webp" alt="" width={56} height={56} loading="eager" className="h-14 w-14 rounded-full object-cover" />
              <p className="text-navy-700">
                <span className="font-semibold text-navy-900">Prue Sinclair, founder.</span> {HERO.proof}, across Boston, New York and London.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* ---------- In numbers ----------
          One compact strip that sits across the bottom edge of the hero. */}
      <section className="relative z-10 -mt-10 lg:-mt-12" aria-labelledby="numbers-title">
        <div className="container-site">
          <h2 id="numbers-title" className="sr-only">
            HR Pivot Works in numbers
          </h2>
          <div className="relative" data-reveal>
            {/* Soft brand-coloured glow under the strip. The colours travel slowly left to right. */}
            <div aria-hidden className="numbers-glow">
              <span />
            </div>
          <dl className="relative grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-white shadow-(--shadow-float) lg:grid-cols-4">
            {NUMBERS.map((n, i) => (
              <div
                key={n.unit}
                className={`flex flex-col-reverse justify-end px-5 py-5 md:px-7 md:py-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
              >
                <dd className="mt-1.5 text-sm text-navy-700 md:text-[15px]">{n.label}</dd>
                <dt className="flex flex-wrap items-baseline gap-x-2">
                  <span className="display whitespace-nowrap text-4xl tabular-nums text-navy-900 md:text-5xl">{n.value}</span>
                  <span className="text-sm font-semibold text-teal-700 md:text-base">{n.unit}</span>
                </dt>
              </div>
            ))}
          </dl>
          </div>
        </div>
      </section>

      {/* ---------- Where I help ---------- */}
      <section className="section" aria-labelledby="focus-title">
        <div className="container-site">
          <SectionHead
            id="focus-title"
            eyebrow="Where I help"
            title={
              <>
                From everyday decisions to <em>major business change.</em>
              </>
            }
            lead="Experienced advice and practical solutions for leadership, people, and workforce challenges."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {FOCUS_AREAS.map((f) => (
              <li key={f.title} data-reveal>
                <Link href={f.href} className="card card-link focus-card group relative isolate flex h-full flex-col overflow-hidden">
                  {/* 4:3 frame matches the photographs, so nothing is cropped away. */}
                  <div className="relative aspect-[4/3] bg-mist">
                    <Image src={f.image} alt="" fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
                  </div>
                  <CardWave />
                  <div className="relative flex flex-1 flex-col p-6 md:p-8">
                    <h3 className="display text-2xl md:text-3xl">{f.title}</h3>
                    <p className="mt-3 text-navy-700">{f.body}</p>
                    <p className="link-arrow mt-auto pt-6">
                      {f.link}
                      <Arrow />
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- The belief ---------- */}
      <Statement
        label="What Prue believes"
        image="/images/statement-waves.webp"
        text="The human side of business isn’t separate from the strategy."
        emphasis="It’s what makes the strategy work."
        attribution="Prue Sinclair, on 25 years of mergers, restructurings and leadership transitions."
      />

      {/* ---------- How I work ---------- */}
      <section className="section bg-mist" aria-labelledby="process-title">
        <div className="container-site">
          <SectionHead
            id="process-title"
            eyebrow="How I work"
            title={
              <>
                Listen. Understand. <em>Get things done.</em>
              </>
            }
            lead="Six steps, used as needed. You don’t need to go through all of them or commit to a lengthy engagement."
            aside={<ArrowLink href="/how-i-work">See the full approach</ArrowLink>}
          />
          <div className="mt-12">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section" aria-labelledby="services-title">
        <div className="container-site">
          <SectionHead
            id="services-title"
            eyebrow="Services"
            title={
              <>
                Experienced advice. Practical solutions. <em>Real results.</em>
              </>
            }
            aside={<ArrowLink href="/services">All services</ArrowLink>}
          />
          <div className="mt-12">
            <ServiceRows />
          </div>
        </div>
      </section>

      {/* ---------- Prue ---------- */}
      <section className="section border-t border-line-soft" aria-labelledby="prue-title">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <Image
              src="/people/prue-sinclair.webp"
              alt="Prue Sinclair, founder of HR Pivot Works"
              width={1000}
              height={1000}
              sizes="(min-width: 1024px) 480px, 100vw"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <p className="eyebrow" data-reveal>
              About HR Pivot Works
            </p>
            <h2 id="prue-title" className="display mt-4 text-4xl md:text-5xl" data-reveal>
              You work <em>directly with Prue.</em>
            </h2>
            <p className="mt-6 max-w-[58ch] text-lg" data-reveal>
              Independent boutique advisory founded by Prudence “Prue” Sinclair, with more than 25 years of executive leadership experience helping
              founders, CEOs, and business owners.
            </p>
            <blockquote className="display mt-8 max-w-[30ch] border-l-2 border-teal-500 pl-5 text-2xl text-navy-900 md:text-3xl" data-reveal>
              “I listen. I think strategically. I get things done.”
            </blockquote>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2" data-reveal>
              {CREDENTIALS.map((c) => (
                <li key={c} className="flex gap-3 text-navy-700">
                  <Check className="mt-1 text-teal-600" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8" data-reveal>
              <ArrowLink href="/about">Meet Prue</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* ---------- From the Field ---------- */}
      <section className="section" aria-labelledby="field-title">
        <div className="container-site">
          <SectionHead
            id="field-title"
            eyebrow="Leadership & People Insight"
            title={
              <>
                From <em>the Field.</em>
              </>
            }
            lead="Real experiences. Practical insights. Fresh perspectives."
            aside={<ArrowLink href="/insights">All articles</ArrowLink>}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {POSTS.slice(0, 3).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>

          <div id="newsletter" className="on-dark mt-12 grid scroll-mt-28 gap-10 rounded-2xl bg-navy-900 p-8 text-white md:p-12 lg:grid-cols-2" data-reveal>
            <div>
              <h3 className="display text-3xl text-white md:text-4xl">Leadership & People Insight, in your inbox.</h3>
              <p className="mt-4 max-w-[44ch] text-navy-100">
                Grounded observations on leadership, people and AI at work, written by Prue from inside real businesses.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>

      <FaqSection />
      <ClosingCta />
    </>
  );
}
