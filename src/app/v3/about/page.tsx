import Image from "next/image";
import { FinalCta, SectionHead, Testimonials } from "@/components/v3/sections";
import { Story } from "@/components/v3/Story";
import { BookBtn, Eyebrow, More, PageHead, Tonal } from "@/components/v3/ui";
import { CREDENTIALS, HOW_I_HELP, SITE } from "@/content/site";
import { ABOUT_INTRO, ABOUT_STORY } from "@/content/v2";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Prue Sinclair",
  description: "Meet Prue Sinclair, founder of HR Pivot Works. 25+ years working with founders, CEOs and boards on people, leadership and business change.",
  path: "/about",
});

export default function V3About() {
  return (
    <>
      <PageHead eyebrow="About Prue Sinclair" l1="Experienced judgment." l2="Real-world solutions." lead="I’m Prue Sinclair, founder of HR Pivot Works.">
        <BookBtn />
      </PageHead>

      <section className="paper sec" aria-labelledby="who-title">
        <div className="wrap grid items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="pic aspect-[4/5]" data-up="">
              <Image src="/people/prue-sinclair.webp" alt="Prue Sinclair, founder of HR Pivot Works" width={1000} height={1000} loading="eager" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="badge !border-transparent !bg-white">
                <span className="dot" />
                {SITE.founder}
              </span>
              <span className="badge !border-transparent !bg-white">Florida</span>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow>Who I am</Eyebrow>
            <Tonal id="who-title" l1="Twenty-five years" l2="at the moments that mattered." className="disp mt-5" />
            <div className="body-lg dim mt-8 space-y-5" data-up="">
              {ABOUT_INTRO.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {CREDENTIALS.map((c) => (
                <div key={c} className="card p-4 text-[14px]" data-up="">
                  <p className="mono">Credential</p>
                  <p className="mt-2 font-medium">{c}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec spot relative overflow-clip text-center" aria-label="What Prue believes">
        <div className="bloom left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: 760, height: 760 }} aria-hidden="true" />
        <div className="wrap relative">
          <Eyebrow>What Prue believes</Eyebrow>
          <Tonal as="p" l1="Communication isn’t just about talking to your people." l2="It’s about listening to them." className="disp mx-auto mt-6 max-w-[22ch]" />
        </div>
      </section>

      <section className="sec" aria-label="Prue’s perspective">
        <div className="wrap space-y-4">
          {ABOUT_STORY.map((b, i) => (
            <article key={b.title} className="card grid gap-8 p-8 md:p-12 lg:grid-cols-12" data-up="">
              <div className="lg:col-span-5">
                <p className="mono">Perspective {String(i + 1).padStart(2, "0")}</p>
                <h2 className="h2 mt-4">{b.title}</h2>
              </div>
              <div className="dim space-y-4 text-[16px] lg:col-span-7">
                {b.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sec relative border-t border-[var(--line)]" aria-labelledby="steps-title">
        <div className="wrap">
          <SectionHead id="steps-title" eyebrow="What working together looks like" l1="I listen. I think strategically." l2="I get things done." />
          <div className="mt-14">
            <Story />
          </div>
        </div>
      </section>

      <section className="paper sec" aria-labelledby="help-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>How I help</Eyebrow>
            <Tonal id="help-title" l1="One point of contact." l2="Five ways I help." className="disp mt-5" />
            <div className="mt-8" data-up="">
              <More href="/services">See all services</More>
            </div>
          </div>
          <ul className="space-y-2.5 lg:col-span-7">
            {HOW_I_HELP.map((h) => (
              <li key={h} className="card flex items-center justify-between gap-4 p-5 text-[16px] font-medium" data-up="">
                {h}
                <span className="dot amber shrink-0" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Testimonials />
      <FinalCta />
    </>
  );
}
