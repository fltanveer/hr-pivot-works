import Image from "next/image";
import { NewsletterForm } from "@/components/sections/Forms";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { HeroWave } from "@/components/sections/HeroWave";
import {
  ClosingCta,
  FaqSection,
  CardWave,
  PostCard,
  Swells,
  ProcessSteps,
  SectionHead,
  TestimonialsSection,
  Statement,
} from "@/components/sections/shared";
import { ArrowLink, BookButton, Check, JsonLd } from "@/components/site/ui";
import { POSTS } from "@/content/posts";
import { CHALLENGES, COST_OF_WAITING, DATA_PROTECTION, HERO, NUMBERS, PATHS, SITE, WHO, WHY } from "@/content/site";
import { faqLd, personLd } from "@/lib/seo";
import type { Metadata } from "next";

const HOME_DESCRIPTION =
  "Independent AI strategy and people advisory for founders and CEOs of businesses with up to 100 employees. Find where AI pays off and protect your team, data and margins.";

export const metadata = {
  title: { absolute: "AI Strategy & People Advisory for Founder-Led Businesses | HR Pivot Works" },
  description: HOME_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    url: "/",
    title: "Doing nothing about AI is now the riskier choice.",
    description: HOME_DESCRIPTION,
  },
} satisfies Metadata;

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
              {HERO.h1[0]} <em>{HERO.h1[1]}</em>
            </h1>
            <p className="mt-6 max-w-[54ch] text-lg text-navy-800" data-reveal>
              {HERO.body}
            </p>
            <div className="mt-8 flex flex-col gap-x-7 gap-y-4 sm:flex-row sm:flex-wrap sm:items-center" data-reveal>
              <BookButton label={HERO.cta} className="sm:whitespace-nowrap" />
              <ArrowLink href="#paths">{HERO.secondary}</ArrowLink>
            </div>
            <div className="mt-10 flex items-center gap-4 border-t border-line pt-6" data-reveal>
              <Image src="/people/prue-sinclair.webp" alt="Prue Sinclair" width={56} height={56} loading="eager" className="h-14 w-14 shrink-0 rounded-full object-cover" />
              <p className="text-[15px] text-navy-800">{HERO.trust.join("\u00a0· ")}</p>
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
                  {n.prefix && <span className="text-sm font-semibold text-teal-700 md:text-base">{n.prefix}</span>}
                  <span className="display whitespace-nowrap text-4xl tabular-nums text-navy-900 md:text-5xl">{n.value}</span>
                  <span className="text-sm font-semibold text-teal-700 md:text-base">{n.unit}</span>
                </dt>
              </div>
            ))}
          </dl>
          </div>
        </div>
      </section>

      {/* ---------- The cost of waiting ---------- */}
      <section className="py-16 lg:py-24" aria-labelledby="waiting-title">
        <div className="container-site">
          <h2 id="waiting-title" className="display max-w-[720px] text-4xl md:text-5xl" data-reveal>
            {COST_OF_WAITING.title[0]} <em>{COST_OF_WAITING.title[1]}</em>
          </h2>
          <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3 lg:mt-12">
            {COST_OF_WAITING.items.map((item) => (
              <li key={item.lead} className="border-t-2 border-teal-500 pt-5" data-reveal>
                <h3 className="text-xl font-semibold leading-snug">{item.lead}</h3>
                <p className="mt-3 text-navy-700">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- The turn: a full-width band that hands over to the three paths ---------- */}
      <div className="on-dark relative isolate overflow-hidden py-20 text-white md:py-24 lg:py-32" style={{ background: "var(--gradient-deep-navy)" }}>
        <div className="absolute inset-0 -z-10">
          <Swells pace={1.6} />
        </div>
        <p className="display container-site text-center text-4xl text-balance text-white md:text-5xl lg:text-6xl" data-reveal>
          <span className="mx-auto block max-w-[30ch]">{COST_OF_WAITING.bridge[0]}</span>
          <em className="mt-2 block">{COST_OF_WAITING.bridge[1]}</em>
        </p>
      </div>

      {/* ---------- Three paths ---------- */}
      <section id="paths" className="relative scroll-mt-16 bg-mist pb-18 pt-32 lg:pb-28 lg:pt-44" aria-labelledby="paths-title">
        {/* Leaves the bottom edge of the band and stops just above the headline. */}
        <svg className="path-route pointer-events-none absolute left-1/2 top-0 h-25 w-4 -translate-x-1/2 lg:h-36" aria-hidden focusable="false">
          <line x1="8" y1="0" x2="8" y2="100%" />
          <circle className="path-route-start" cx="8" cy="0" r="6" />
          <svg x="0" y="100%" overflow="visible">
            <path className="path-route-tip" d="M2 -6L8 0L14 -6" />
          </svg>
        </svg>
        <div className="container-site">
          <h2 id="paths-title" className="display text-center text-4xl text-balance md:text-5xl" data-reveal>
            Three paths. <em className="block">Start where your business is.</em>
          </h2>
          {/* The split appears only where the cards sit side by side. Each branch ends in a badge on
              the top edge of its card; the card itself names the path, so this is decorative. */}
          <div className="pointer-events-none relative z-10 -mb-[22px] mt-8 hidden lg:block" data-reveal="fade" aria-hidden>
            <svg className="path-route block h-24 w-full" viewBox="0 0 1200 96" preserveAspectRatio="none" focusable="false">
              <path d="M600 0V96" />
              <path d="M600 40H206Q192 40 192 54V96" />
              <path d="M600 40H994Q1008 40 1008 54V96" />
            </svg>
            <div className="grid grid-cols-3 gap-6">
              {PATHS.map((path) => (
                <span key={path.letter} className="path-badge">
                  {path.letter}
                </span>
              ))}
            </div>
          </div>
          {/* Subgrid keeps the headline, copy, points and button of all three cards on shared lines. */}
          <ul className="mt-12 grid gap-6 lg:mt-0 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_auto_auto] lg:gap-y-0">
            {PATHS.map((path) => (
              <li
                key={path.letter}
                className="card focus-card relative isolate flex flex-col overflow-hidden lg:row-span-5 lg:grid lg:grid-rows-subgrid"
                data-reveal
              >
                <CardWave />
                <div className="relative aspect-[3/2] bg-mist md:aspect-[5/2] lg:aspect-[3/2]">
                  <Image src={path.image} alt="" fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
                </div>
                <div className="px-6 pt-6 md:px-8 md:pt-8">
                  <p className="text-sm font-semibold text-teal-700">
                    Path {path.letter}: {path.name}
                  </p>
                  <h3 className="display mt-3 text-2xl leading-[1.15] md:text-[1.75rem]">{path.title}</h3>
                </div>
                <p className="px-6 pt-4 text-navy-700 md:px-8">{path.body}</p>
                <div className="px-6 pt-6 md:px-8">
                  <ul className="space-y-3 border-t border-line pt-6">
                    {path.points.map((point) => (
                      <li key={point} className="flex gap-3 text-navy-800">
                        <Check className="mt-1 text-teal-600" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {path.bestFor && (
                    <p className="mt-6 text-[15px] text-navy-700">
                      <strong className="font-semibold text-navy-900">Best for:</strong> {path.bestFor}
                    </p>
                  )}
                </div>
                <div className="mt-auto p-6 pt-8 md:p-8">
                  <BookButton label={path.cta} className="w-full" />
                </div>
              </li>
            ))}
          </ul>

          {/* Spans the full width under the three cards, because it applies to all of them. */}
          <div
            className="on-dark mt-6 grid gap-x-12 gap-y-6 rounded-2xl p-8 text-white md:p-12 lg:grid-cols-12"
            style={{ background: "var(--gradient-deep-navy)" }}
            data-reveal
          >
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-cyan-200">{DATA_PROTECTION.eyebrow}</p>
              <h3 className="display mt-4 text-3xl text-white md:text-5xl">
                {DATA_PROTECTION.title[0]} <em>{DATA_PROTECTION.title[1]}</em>
              </h3>
            </div>
            <p className="self-end text-lg text-navy-100 lg:col-span-6">{DATA_PROTECTION.body}</p>
          </div>
        </div>
      </section>

      {/* ---------- Why HR Pivot Works ---------- */}
      <section className="section" aria-labelledby="why-title">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <Image
              src="/people/prue-sinclair.webp"
              alt="Prue Sinclair, founder of HR Pivot Works"
              width={1000}
              height={1000}
              sizes="(min-width: 1024px) 480px, 100vw"
              className="aspect-square w-full rounded-2xl object-cover"
            />
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <p className="eyebrow" data-reveal>
              {WHY.eyebrow}
            </p>
            <h2 id="why-title" className="display mt-4 text-4xl md:text-5xl" data-reveal>
              {WHY.title[0]} <em className="block">{WHY.title[1]}</em>
            </h2>
            <div className="mt-6 max-w-[60ch] space-y-5 text-lg" data-reveal>
              {WHY.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8" data-reveal>
              <ArrowLink href="/about">Meet Prue</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Who we work with ---------- */}
      <section className="border-t border-line-soft py-16 lg:py-24" aria-labelledby="who-title">
        <div className="container-site grid gap-x-10 gap-y-6 lg:grid-cols-12">
          <h2 id="who-title" className="display text-4xl md:text-5xl lg:col-span-4" data-reveal>
            Who <em>we work with</em>
          </h2>
          <div className="lg:col-span-8" data-reveal>
            <p className="display text-2xl leading-snug text-navy-900 md:text-3xl md:leading-[1.3]">{WHO}</p>
          </div>
        </div>
      </section>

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

      {/* ---------- The belief ---------- */}
      <Statement
        label="What Prue believes"
        image="/images/statement-waves.webp"
        text="The human side of business isn’t separate from the strategy."
        emphasis="It’s what makes the strategy work."
        attribution="Prue Sinclair, on 25 years of mergers, restructurings and leadership transitions."
      />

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

      {/* ---------- The challenge, and how we can help ---------- */}
      <section className="section bg-mist" aria-labelledby="challenge-title">
        <div className="container-site">
          <h2 id="challenge-title" className="display max-w-[720px] text-4xl md:text-5xl" data-reveal>
            The challenge, and <em>how HR Pivot Works can help</em>
          </h2>
          <dl className="mt-10 border-t border-line lg:mt-12">
            {CHALLENGES.map((c) => (
              <div key={c.q} className="grid gap-x-10 gap-y-2 border-b border-line py-6 md:grid-cols-12 md:items-baseline" data-reveal>
                <dt className="display text-2xl leading-snug text-navy-900 md:col-span-5">“{c.q}”</dt>
                <dd className="text-lg text-navy-700 md:col-span-7">{c.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FaqSection />
      <ClosingCta />
    </>
  );
}
