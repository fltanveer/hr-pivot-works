import Image from "next/image";
import { Steps, Testimonials } from "@/components/v2/sections";
import { BookBtn, Frame, Ghost, Label, Lines, PageHead, PivotMark } from "@/components/v2/ui";
import { CREDENTIALS, HOW_I_HELP, SITE } from "@/content/site";
import { ABOUT_INTRO, ABOUT_STORY, IMG } from "@/content/v2";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Prue Sinclair",
  description: "Meet Prue Sinclair, founder of HR Pivot Works. 25+ years working with founders, CEOs and boards on people, leadership and business change.",
  path: "/about",
});

export default function V2About() {
  return (
    <>
      <PageHead
        label="About Prue Sinclair"
        lines={["Experienced judgment.", "Independent thinking.", <span key="h" className="hl">Real-world solutions.</span>]}
        lead="I’m Prue Sinclair, founder of HR Pivot Works."
      >
        <BookBtn />
      </PageHead>

      <section className="bone sec" aria-labelledby="who-title">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="frame aspect-[4/5] rounded-[4px]" data-wipe="">
              <Image src="/people/prue-sinclair.webp" alt="Prue Sinclair, founder of HR Pivot Works" width={1000} height={1000} sizes="(min-width: 1024px) 40vw, 100vw" loading="eager" />
            </div>
            <p className="label muted mt-4">{SITE.founder} · Florida</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Label className="muted">Who I am</Label>
            <Lines id="who-title" className="d d-l mt-6" lines={["New Zealand.", "Boston. London.", <span key="h" className="hl">Naples.</span>]} />
            <div className="body-l mt-10 space-y-5 text-[var(--ink-2)]" data-rise="">
              {ABOUT_INTRO.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="signal py-[clamp(80px,12vw,180px)]" aria-label="What Prue believes">
        <div className="wrap">
          <Label>What Prue believes</Label>
          <Lines
            as="p"
            className="d d-l mt-8"
            lines={["Communication isn’t just", "about talking to your people.", "It’s about listening to them."]}
          />
        </div>
      </section>

      <section className="bone sec" aria-label="Prue’s perspective">
        <div className="wrap space-y-28 md:space-y-40">
          {ABOUT_STORY.map((b, i) => (
            <article key={b.title} className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Lines as="h2" className="d d-m" lines={[b.title]} />
                {i === 1 && <Frame image={IMG.listen} className="mt-10 aspect-[4/5] max-w-[420px] rounded-[4px]" sizes="420px" />}
              </div>
              <div className="body-l space-y-5 text-[var(--ink-2)] lg:col-span-6 lg:col-start-7" data-rise="">
                {b.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <Steps title={["I listen. I think strategically.", <span key="h" className="hl">I get things done.</span>]} />

      <section className="bone sec" aria-labelledby="help-title">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          <div>
            <Lines id="help-title" className="d d-l" lines={["How I help"]} />
            <ul className="mt-10">
              {HOW_I_HELP.map((h) => (
                <li key={h} className="flex items-center gap-5 border-t border-[var(--line)] py-5 text-xl font-medium last:border-b" data-rise="">
                  <PivotMark size={16} className="shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-8" data-rise="">
              <Ghost href="/services">See all services</Ghost>
            </div>
          </div>
          <div>
            <Lines className="d d-l" lines={["Credentials"]} />
            <ul className="mt-10">
              {CREDENTIALS.map((c) => (
                <li key={c} className="border-t border-[var(--line)] py-5 text-xl font-medium last:border-b" data-rise="">
                  {c}
                </li>
              ))}
            </ul>
            <p className="muted mt-8 max-w-[52ch]" data-rise="">
              Founders, CEOs, business owners, family enterprises, boards, and private equity and venture-backed companies, nationwide and globally.
            </p>
          </div>
        </div>
      </section>

      <Testimonials dark />
    </>
  );
}
