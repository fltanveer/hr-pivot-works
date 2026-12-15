import Image from "next/image";
import Link from "next/link";
import { Audiences, LatestPosts, ScrubWords, Steps, Testimonials, Faq } from "@/components/v2/sections";
import { ServiceList } from "@/components/v2/ServiceList";
import { BookBtn, Btn, Frame, Ghost, Label, Lines, Marquee, PivotMark } from "@/components/v2/ui";
import { FOCUS_AREAS, HERO, NUMBERS } from "@/content/home-first-copy";
import { CREDENTIALS, SITE } from "@/content/site";
import { FOCUS_IMG, IMG } from "@/content/v2";
import { pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({
    title: "AI won’t transform your business. Your people will.",
    description: SITE.description,
    path: "/",
  }),
  title: { absolute: "HR Pivot Works | AI won’t transform your business. Your people will." },
};

export default function V2Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="night relative overflow-hidden pt-36 md:pt-44" aria-labelledby="hero-title">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[var(--on-night-2)]" data-rise="">
            <Label>{HERO.eyebrow}</Label>
            <p className="label">{SITE.areas.join(" · ")}</p>
          </div>
          <h1 id="hero-title" className="sr-only">
            {HERO.h1.join(" ")}
          </h1>
          <div aria-hidden="true" className="mt-10 md:mt-14">
            <Lines as="p" className="d d-l outline" lines={["AI won’t transform", "your business."]} />
            <Lines as="p" className="d d-mega hl mt-2 md:!text-[11.2vw]" lines={["Your people will."]} delay={0.25} />
          </div>
          <div className="mt-12 grid items-end gap-10 md:mt-16 md:grid-cols-12" data-rise="">
            <p className="text-[clamp(20px,1.8vw,28px)] leading-snug font-medium md:col-span-6">{HERO.standfirst}</p>
            <div className="flex flex-wrap items-center gap-6 md:col-span-6 md:justify-end">
              <BookBtn />
              <Ghost href="/how-i-work">How I work</Ghost>
            </div>
          </div>
        </div>
        <div className="mt-20 md:mt-28">
          <div className="frame aspect-[16/10] md:aspect-[16/8]" data-expand="">
            <Image src={IMG.hero.src} alt={IMG.hero.alt} width={IMG.hero.w} height={IMG.hero.h} loading="eager" sizes="100vw" className="scale-[1.18]" data-parallax="" />
          </div>
        </div>
        <PivotMark size={260} spin className="pointer-events-none absolute top-[38%] -right-28 opacity-90 max-md:hidden" />
      </section>

      {/* ---------- Intro ---------- */}
      <section className="bone sec" aria-labelledby="intro-label">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Label className="muted">
              <span id="intro-label">From Prue</span>
            </Label>
          </div>
          <div className="lg:col-span-9">
            <ScrubWords text={HERO.body} className="lede !text-[clamp(28px,3.6vw,60px)] !leading-[1.08]" />
            <div className="mt-12 flex flex-wrap items-center gap-8" data-rise="">
              <Btn href="/about">Meet Prue</Btn>
              <p className="muted max-w-[34ch]">{HERO.proof}.</p>
            </div>
          </div>
        </div>

        <dl className="wrap mt-28 grid grid-cols-2 gap-x-8 gap-y-14 border-t border-[var(--line)] pt-14 lg:grid-cols-4">
          {NUMBERS.map((n) => (
            <div key={n.label} data-rise="">
              <dt className="sr-only">{n.label}</dt>
              <dd>
                <span className="d block text-[clamp(64px,8vw,140px)] leading-[0.85]">{n.value}</span>
                <span className="mt-4 block text-lg font-semibold">{n.unit}</span>
                <span className="muted block max-w-[24ch]">{n.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- Focus areas ---------- */}
      <section className="bone pb-[clamp(96px,14vw,200px)]" aria-labelledby="focus-title">
        <div className="wrap">
          <Label className="muted">Where I come in</Label>
          <Lines id="focus-title" className="d d-xl mt-6" lines={["Three moments", "that decide", <span key="h" className="hl">a business.</span>]} />
          <div className="mt-24 space-y-28 md:space-y-40">
            {FOCUS_AREAS.map((f, i) => (
              <article key={f.title} className="grid items-center gap-10 md:grid-cols-12">
                <Frame
                  image={FOCUS_IMG[i]}
                  className={`aspect-[4/5] rounded-[4px] md:col-span-5 ${i % 2 ? "md:order-2 md:col-start-8" : ""}`}
                  sizes="(min-width: 768px) 40vw, 100vw"
                />
                <div className={`md:col-span-6 ${i % 2 ? "md:order-1" : "md:col-start-7"}`}>
                  <Lines as="h3" className="d text-[clamp(44px,5.4vw,104px)]" lines={[f.title]} />
                  <p className="body-l mt-8 text-[var(--ink-2)]" data-rise="">
                    {f.body}
                  </p>
                  <div className="mt-8" data-rise="">
                    <Ghost href={f.href}>{f.link}</Ghost>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Six steps ---------- */}
      <Steps />

      {/* ---------- Services ---------- */}
      <section className="bone sec" aria-labelledby="svc-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Label className="muted">Services</Label>
              <Lines id="svc-title" className="d d-xl mt-6" lines={["What I do."]} />
            </div>
            <p className="muted max-w-[38ch]" data-rise="">
              Seven ways in. Each one starts with a confidential conversation and stays as small or as large as the problem.
            </p>
          </div>
          <div className="mt-16">
            <ServiceList />
          </div>
        </div>
      </section>

      {/* ---------- Audiences ---------- */}
      <section className="night" aria-labelledby="who-title">
        <div className="signal d py-6 text-[clamp(44px,7vw,120px)] leading-none">
          <Marquee items={["Founders", "Business owners", "Family offices", "Boards", "Private equity", "Venture capital", "CEOs"]} />
        </div>
        <div className="wrap sec">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Label className="text-[var(--on-night-2)]">Who I work with</Label>
              <Lines id="who-title" className="d d-l mt-6" lines={["Businesses of", <span key="h" className="hl">5 to 200 people.</span>]} />
            </div>
            <div className="flex items-end lg:col-span-4 lg:col-start-9" data-rise="">
              <Ghost href="/who-i-work-with">Who I work with</Ghost>
            </div>
          </div>
          <div className="mt-20">
            <Audiences />
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <Testimonials />

      {/* ---------- Credentials strip ---------- */}
      <section className="night" aria-label="Credentials">
        <div className="wrap grid gap-10 py-20 md:grid-cols-12">
          <div className="md:col-span-4">
            <Frame image={IMG.pivot} className="aspect-[2/3] max-w-[320px] rounded-[4px]" sizes="320px" />
          </div>
          <div className="flex flex-col justify-between gap-12 md:col-span-7 md:col-start-6">
            <Lines className="d d-l" lines={["Twenty-five years", "working with the people", <span key="h" className="hl">who decide.</span>]} />
            <ul className="grid gap-4 sm:grid-cols-2">
              {CREDENTIALS.map((c) => (
                <li key={c} className="flex gap-3 border-t border-[var(--line-night)] pt-4 text-[var(--on-night-2)]" data-rise="">
                  <PivotMark size={12} className="mt-1.5 shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Insights ---------- */}
      <section className="bone sec" aria-labelledby="ins-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Label className="muted">From the Field</Label>
              <Lines id="ins-title" className="d d-xl mt-6" lines={["Notes from", "the field."]} />
            </div>
            <div data-rise="">
              <Ghost href="/insights">All articles</Ghost>
            </div>
          </div>
          <div className="mt-16">
            <LatestPosts />
          </div>
        </div>
      </section>

      <Faq indexes={[0, 3, 5, 7]} />

      <section className="bone border-t border-[var(--line)]" aria-label="Classic design">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-sm">
          <p className="muted">You’re viewing the v2 design of {SITE.name}.</p>
          <Link href="/" className="ghost">
            Switch to the classic design
          </Link>
        </div>
      </section>
    </>
  );
}
