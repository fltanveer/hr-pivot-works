import { Audiences, ClosingRing, Faq, LatestPosts, Partners, ServiceGrid, Stats, Steps, Stories } from "@/components/v5/sections";
import { BookBtn, Btn2, Chip, More, Photo, ProofHead, SectionHead } from "@/components/v5/ui";
import { FOCUS_AREAS, HERO } from "@/content/home-first-copy";
import { CREDENTIALS, SITE } from "@/content/site";
import { FOCUS_IMG, IMG } from "@/content/v5";
import { pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({ title: "AI won’t transform your business. Your people will.", description: SITE.description, path: "/" }),
  title: { absolute: "HR Pivot Works | AI won’t transform your business. Your people will." },
};

export default function V5Home() {
  return (
    <>
      {/* ---------- Hero: two-tone proof headline + people with pinned proof ---------- */}
      <section className="pt-40 pb-16 md:pt-48" aria-labelledby="hero-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Chip>
              <span className="size-2 rounded-full bg-[var(--teal)]" />
              {HERO.eyebrow}
            </Chip>
            <ProofHead as="h1" id="hero-title" claim={HERO.h1[0]} proof={HERO.h1[1]} className="d-xl mt-7 !text-[clamp(48px,5.4vw,92px)]" />
            <p className="body-l muted mt-8" data-rise="">
              {HERO.standfirst}
            </p>
            <div className="mt-10 flex flex-wrap gap-3" data-rise="">
              <BookBtn />
              <Btn2 href="/how-i-work">How I work</Btn2>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            <Photo
              image={IMG.hero}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3.4]"
              pins={[
                { label: "25+ years working with CEOs", mark: "25", color: "#aaebed", style: { top: "8%", left: "-4%" } },
                { label: "Teams of 5 to 200", mark: "5", color: "#c7daf0", style: { top: "46%", right: "-3%" } },
                { label: "30-minute first call", mark: "30", color: "#e3d6f5", style: { bottom: "8%", left: "6%" } },
              ]}
            />
          </div>
        </div>

        {/* Credentials strip in place of a logo wall */}
        <div className="wrap mt-20 border-t border-[var(--line)] pt-8">
          <p className="eyebrow text-center">Credentials</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-x-10 gap-y-3 text-center text-[14.5px] font-semibold text-[#7488a1]">
            {CREDENTIALS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Problem in one line + the numbers ---------- */}
      <section className="sec s-mist" aria-labelledby="problem-title">
        <div className="wrap">
          <ProofHead
            id="problem-title"
            claim="Most CEOs know AI will change their workforce."
            proof="Few know where to start."
            className="d-l max-w-[22ch]"
          />
          <p className="body-l muted mt-6" data-rise="">
            {HERO.body}
          </p>
          <div className="mt-16">
            <Stats />
          </div>
        </div>
      </section>

      {/* ---------- Edge-bleed + focus areas ---------- */}
      <section className="sec overflow-clip" aria-labelledby="focus-title">
        <h2 id="focus-title" className="d-xxl pl-[3vw] select-none" data-bleed="right">
          Listen first.
        </h2>
        <div className="wrap mt-16 space-y-24 md:space-y-32">
          {FOCUS_AREAS.map((f, i) => (
            <article key={f.title} className="grid items-center gap-10 lg:grid-cols-12">
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
                <p className="eyebrow">0{i + 1} · Where I come in</p>
                <h3 className="heading mt-4" data-rise="">
                  {f.title}
                </h3>
                <p className="body-l muted mt-5" data-rise="">
                  {f.body}
                </p>
                <div className="mt-7" data-rise="">
                  <More href={f.href}>{f.link}</More>
                </div>
              </div>
              <Photo
                image={FOCUS_IMG[i]}
                className={`aspect-[4/3] lg:col-span-6 ${i % 2 ? "lg:order-1" : "lg:col-start-7"}`}
                sizes="(min-width: 1024px) 50vw, 100vw"
                pins={
                  i === 0
                    ? [{ label: "Confidential conversations", mark: "1:1", color: "#aaebed", style: { bottom: "7%", left: "5%" } }]
                    : i === 1
                      ? [{ label: "Start with the work, not the technology", mark: "AI", color: "#c7daf0", style: { top: "7%", right: "5%" } }]
                      : [{ label: "Succession, M&A, investment", mark: "→", color: "#e3d6f5", style: { bottom: "7%", right: "5%" } }]
                }
              />
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Six steps ---------- */}
      <section className="sec s-mist" aria-labelledby="steps-title">
        <div className="wrap">
          <SectionHead
            id="steps-title"
            eyebrow="How I work"
            claim="Six steps."
            proof="Use only what you need."
            action={<More href="/how-i-work">How I work</More>}
          />
          <div className="mt-14">
            <Steps />
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="sec" aria-labelledby="svc-title">
        <div className="wrap">
          <SectionHead id="svc-title" eyebrow="Services" claim="Seven ways in." proof="One point of contact." action={<More href="/services">All services</More>} />
          <div className="mt-14">
            <ServiceGrid />
          </div>
        </div>
      </section>

      {/* ---------- Who + people ---------- */}
      <section className="sec s-mist" aria-labelledby="who-title">
        <div className="wrap">
          <SectionHead id="who-title" eyebrow="Who I work with" claim="Founders, owners, boards." proof="Teams of 5 to 200." />
          <div className="mt-14">
            <Audiences />
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="people-title">
        <div className="wrap">
          <SectionHead
            id="people-title"
            eyebrow="Partners & advisors"
            claim="You work with Prue."
            proof="Specialists when you need them."
            action={<More href="/partners-and-advisors">Meet the advisors</More>}
          />
          <div className="mt-14">
            <Partners />
          </div>
        </div>
      </section>

      {/* ---------- Stories ---------- */}
      <section className="sec s-mist" aria-labelledby="stories-title">
        <div className="wrap">
          <SectionHead id="stories-title" eyebrow="Testimonials" claim="What leaders say," proof="in their own words." action={<More href="/testimonials">All testimonials</More>} />
          <div className="mt-14">
            <Stories />
          </div>
        </div>
      </section>

      {/* ---------- Insights ---------- */}
      <section className="sec" aria-labelledby="ins-title">
        <div className="wrap">
          <SectionHead id="ins-title" eyebrow="From the Field" claim="Notes from" proof="the field." action={<More href="/insights">All articles</More>} />
          <div className="mt-14">
            <LatestPosts />
          </div>
        </div>
      </section>

      <Faq indexes={[0, 3, 5, 7]} />
      <ClosingRing />
    </>
  );
}
