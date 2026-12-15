import Image from "next/image";
import { ClosingRing, Stats, Steps, Stories } from "@/components/v5/sections";
import { BookBtn, Chip, More, ProofHead, SectionHead } from "@/components/v5/ui";
import { CREDENTIALS, HOW_I_HELP, SITE } from "@/content/site";
import { ABOUT_INTRO, ABOUT_STORY } from "@/content/v2";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Prue Sinclair",
  description: "Meet Prue Sinclair, founder of HR Pivot Works. 25+ years working with founders, CEOs and boards on people, leadership and business change.",
  path: "/about",
});

export default function V5About() {
  return (
    <>
      <section className="pt-40 pb-20 md:pt-48" aria-labelledby="about-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Chip>About Prue Sinclair</Chip>
            <ProofHead as="h1" id="about-title" claim="Experienced judgment." proof="25+ years working with CEOs." className="d-xl mt-6" />
            <p className="body-l muted mt-8" data-rise="">
              I’m Prue Sinclair, founder of HR Pivot Works.
            </p>
            <div className="mt-10" data-rise="">
              <BookBtn />
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="absolute inset-[6%] -z-0 rounded-[40%_60%_55%_45%/45%_40%_60%_55%] bg-[var(--cyan)]" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]" data-rise="">
              <Image src="/people/prue-sinclair.webp" alt="Prue Sinclair, founder of HR Pivot Works" width={1000} height={1000} loading="eager" quality={85} sizes="(min-width: 1024px) 40vw, 100vw" className="size-full object-cover" />
            </div>
            <span className="pin" style={{ background: "#ffffff", bottom: "6%", left: "-4%" }} data-pop="">
              <span className="ic">NZ</span>
              {SITE.founder}
            </span>
          </div>
        </div>
      </section>

      <section className="sec s-mist" aria-labelledby="who-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead id="who-title" eyebrow="Who I am" claim="Boston, New York, London." proof="Now Naples." />
          </div>
          <div className="body-l space-y-5 lg:col-span-6 lg:col-start-7" data-rise="">
            {ABOUT_INTRO.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="wrap mt-16">
          <Stats />
        </div>
      </section>

      <section className="sec" aria-label="Prue’s perspective">
        <div className="wrap">
          <ProofHead claim="Communication isn’t just about talking to your people." proof="It’s about listening to them." className="d-l max-w-[24ch]" />
          <div className="mt-16 grid gap-4 lg:grid-cols-3">
            {ABOUT_STORY.map((b, i) => (
              <article key={b.title} className={`${i === 2 ? "card-dark" : "card"} p-7`} data-rise="">
                <h2 className="title">{b.title}</h2>
                <div className={`mt-4 space-y-3 text-[15px] ${i === 2 ? "text-[#c7daf0]" : "muted"}`}>
                  {b.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec s-mist" aria-labelledby="steps-title">
        <div className="wrap">
          <SectionHead id="steps-title" eyebrow="Working together" claim="I listen. I think strategically." proof="I get things done." action={<More href="/how-i-work">How I work</More>} />
          <div className="mt-14">
            <Steps />
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="help-title">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead id="help-title" eyebrow="How I help" claim="Five ways" proof="I help." />
            <ul className="mt-10 space-y-2.5">
              {HOW_I_HELP.map((h) => (
                <li key={h} className="card flex items-center gap-4 p-5 font-semibold text-[var(--ink)]" data-rise="">
                  <span className="size-2.5 shrink-0 rounded-[3px] bg-[var(--teal)]" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="Credentials" claim="Trained" proof="and certified." />
            <ul className="mt-10 space-y-2.5">
              {CREDENTIALS.map((c) => (
                <li key={c} className="card p-5 font-semibold text-[var(--ink)]" data-rise="">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec s-mist" aria-labelledby="stories-title">
        <div className="wrap">
          <SectionHead id="stories-title" eyebrow="Testimonials" claim="What leaders say," proof="in their own words." />
          <div className="mt-14">
            <Stories />
          </div>
        </div>
      </section>
      <ClosingRing />
    </>
  );
}
