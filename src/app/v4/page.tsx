import Image from "next/image";
import { Audiences, Faq, LatestPosts, Quotes, ServiceBento, StepsRail } from "@/components/v4/sections";
import { BookPill, More, Pic } from "@/components/v4/ui";
import { FOCUS_AREAS, HERO, NUMBERS } from "@/content/home-first-copy";
import { CREDENTIALS, SITE } from "@/content/site";
import { FOCUS_IMG, IMG } from "@/content/v4";
import { pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({ title: "AI won’t transform your business. Your people will.", description: SITE.description, path: "/" }),
  title: { absolute: "HR Pivot Works | AI won’t transform your business. Your people will." },
};

export default function V4Home() {
  const [lead1, lead2] = HERO.h1;
  return (
    <>

      {/* ---------- Hero ---------- */}
      <section className="s-bg pt-16 pb-14 text-center md:pt-24 md:pb-20" aria-labelledby="hero-title">
        <div className="wrap">
          <p className="t-eyebrow sub" data-hero="">
            {HERO.eyebrow}
          </p>
          <h1 id="hero-title" className="t-hero mx-auto mt-4 max-w-[13ch]" data-hero="">
            {lead1} <span className="acc">{lead2}</span>
          </h1>
          <p className="t-lead sub mx-auto mt-6 max-w-[32ch]" data-hero="">
            {HERO.standfirst}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4" data-hero="">
            <BookPill />
            <More href="/how-i-work">See how I work</More>
          </div>
        </div>
      </section>

      {/* ---------- Pinned image: full-bleed shrinks into a rounded card ---------- */}
      <section className="s-bg md:h-dvh" data-pinzoom="" aria-label="An empty meeting room, ready for a conversation">
        <div className="wrap md:hidden">
          <Pic image={IMG.hero} className="aspect-[4/3]" priority />
        </div>
        <div className="relative h-full overflow-hidden max-md:hidden" data-pinzoom-frame="">
          <Image src={IMG.hero.src} alt={IMG.hero.alt} width={IMG.hero.w} height={IMG.hero.h} sizes="100vw" loading="eager" className="h-full w-full object-cover" />
        </div>
      </section>

      {/* ---------- Scrollytelling ---------- */}
      <section className="s-dark sec" data-story="" aria-labelledby="story-title">
        <div className="wrap-wide grid items-start gap-14 md:grid-cols-2">
          <div className="md:sticky md:top-[140px]">
            <div className="overflow-hidden rounded-r" data-story-img="">
              <Image src={IMG.listen.src} alt={IMG.listen.alt} width={IMG.listen.w} height={IMG.listen.h} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/5] w-full object-cover" />
            </div>
          </div>
          <div className="md:pt-[12vh] md:pb-[20vh]">
            <h2 id="story-title" className="t-eyebrow sub">
              The approach
            </h2>
            <div className="mt-8 space-y-[18vh]">
              <p className="t-1" data-lit="">
                Listen first.
              </p>
              <p className="t-1" data-lit="">
                Redesign the work.
              </p>
              <p className="t-1" data-lit="">
                Lead your people <span className="acc">through change.</span>
              </p>
              <div data-lit="">
                <p className="t-lead">{HERO.body}</p>
                <p className="sub mt-6">{HERO.proof}.</p>
                <div className="mt-8">
                  <More href="/about">Meet Prue</More>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Numbers ---------- */}
      <section className="s-bg sec" aria-labelledby="numbers-title">
        <div className="wrap">
          <h2 id="numbers-title" className="t-2 max-w-[18ch]" data-fade="">
            Experience you can measure.
          </h2>
          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
            {NUMBERS.map((n) => (
              <div key={n.label} data-fade="">
                <dt className="sr-only">{n.label}</dt>
                <dd>
                  <span className="num block">{n.value}</span>
                  <span className="t-3 mt-2 block">{n.unit}</span>
                  <span className="sub mt-1 block">{n.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Focus areas ---------- */}
      <section className="s-gray sec" aria-labelledby="focus-title">
        <div className="wrap">
          <h2 id="focus-title" className="t-2" data-fade="">
            Where I come in.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {FOCUS_AREAS.map((f, i) => (
              <article key={f.title} className="tile tile-white flex flex-col" data-fade="">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={FOCUS_IMG[i].src} alt="" width={FOCUS_IMG[i].w} height={FOCUS_IMG[i].h} sizes="(min-width: 768px) 33vw, 100vw" className="cover h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <h3 className="t-3">{f.title}</h3>
                  <p className="sub mt-3">{f.body}</p>
                  <div className="mt-auto pt-6">
                    <More href={f.href}>{f.link}</More>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section id="services" className="s-bg sec scroll-mt-[100px]" aria-labelledby="svc-title">
        <div className="wrap-wide">
          <div className="text-center">
            <h2 id="svc-title" className="t-1" data-fade="">
              Seven ways to help.
            </h2>
            <p className="t-lead sub mx-auto mt-4 max-w-[34ch]" data-fade="">
              One immediate issue, an independent assessment, a project or ongoing advice.
            </p>
          </div>
          <div className="mt-14">
            <ServiceBento />
          </div>
        </div>
      </section>

      <div id="steps" className="scroll-mt-[100px]">
        <StepsRail />
      </div>

      {/* ---------- Who ---------- */}
      <section className="s-dark sec" aria-labelledby="who-title">
        <div className="wrap">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="t-eyebrow sub" data-fade="">
                Who I work with
              </p>
              <h2 id="who-title" className="t-1 mt-3" data-fade="">
                Businesses of <span className="acc">5 to 200</span> people.
              </h2>
              <div className="mt-8" data-fade="">
                <More href="/who-i-work-with">Who I work with</More>
              </div>
            </div>
            <Pic image={IMG.compass} className="aspect-[4/5] max-md:max-w-[420px]" zoom sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <div className="mt-16">
            <Audiences dark />
          </div>
        </div>
      </section>

      <div id="voices" className="scroll-mt-[100px]">
        <Quotes />
      </div>

      {/* ---------- Prue ---------- */}
      <section className="s-gray sec" aria-labelledby="prue-title">
        <div className="wrap grid items-center gap-12 md:grid-cols-2">
          <div className="tile tile-white overflow-hidden" data-fade="">
            <Image src="/people/prue-sinclair.webp" alt="Prue Sinclair, founder of HR Pivot Works" width={1000} height={1000} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-square w-full object-cover" />
          </div>
          <div>
            <p className="t-eyebrow sub" data-fade="">
              Meet Prue
            </p>
            <h2 id="prue-title" className="t-2 mt-3" data-fade="">
              Experienced judgment. Independent thinking. Real-world solutions.
            </h2>
            <ul className="mt-8 space-y-3" data-fade="">
              {CREDENTIALS.map((c) => (
                <li key={c} className="flex gap-3 border-t border-[var(--line)] pt-3">
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8" data-fade="">
              <More href="/about">About Prue</More>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Insights ---------- */}
      <section className="s-bg sec" aria-labelledby="ins-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="ins-title" className="t-2" data-fade="">
              From the Field.
            </h2>
            <div data-fade="">
              <More href="/insights">All articles</More>
            </div>
          </div>
          <div className="mt-12">
            <LatestPosts />
          </div>
        </div>
      </section>

      <Faq indexes={[0, 3, 5, 7]} />
    </>
  );
}
