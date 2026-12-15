import Image from "next/image";
import { Quotes, StepsRail } from "@/components/v4/sections";
import { BookPill, More, Pic } from "@/components/v4/ui";
import { CREDENTIALS, HOW_I_HELP } from "@/content/site";
import { ABOUT_INTRO, ABOUT_STORY, IMG } from "@/content/v4";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Prue Sinclair",
  description: "Meet Prue Sinclair, founder of HR Pivot Works. 25+ years working with founders, CEOs and boards on people, leadership and business change.",
  path: "/about",
});

export default function V4About() {
  return (
    <>
      <section className="s-bg pt-16 pb-10 text-center md:pt-24" aria-labelledby="about-title">
        <div className="wrap">
          <p className="t-eyebrow sub" data-hero="">
            About Prue Sinclair
          </p>
          <h1 id="about-title" className="t-hero mx-auto mt-4 max-w-[14ch]" data-hero="">
            Experienced judgment. <span className="acc">Independent thinking.</span>
          </h1>
          <p className="t-lead sub mx-auto mt-6 max-w-[32ch]" data-hero="">
            Real-world solutions. I’m Prue Sinclair, founder of HR Pivot Works.
          </p>
          <div className="mt-8" data-hero="">
            <BookPill />
          </div>
        </div>
      </section>

      <section className="s-bg pb-[clamp(88px,11vw,160px)]" aria-label="Who I am">
        <div className="wrap grid items-center gap-12 md:grid-cols-2">
          <div className="overflow-hidden rounded-r" data-fade="">
            <Image
              src="/people/prue-sinclair.webp"
              alt="Prue Sinclair, founder of HR Pivot Works"
              width={1000}
              height={1000}
              sizes="(min-width: 768px) 50vw, 100vw"
              loading="eager"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div>
            <h2 className="t-2" data-fade="">
              Who I am.
            </h2>
            <div className="t-body-l sub mt-6 space-y-5" data-fade="">
              {ABOUT_INTRO.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="s-dark sec text-center" aria-label="What Prue believes">
        <div className="wrap">
          <p className="t-eyebrow sub" data-fade="">
            What Prue believes
          </p>
          <p className="t-1 mx-auto mt-5 max-w-[20ch]" data-fade="">
            Communication isn’t just about talking to your people. <span className="acc">It’s about listening to them.</span>
          </p>
        </div>
      </section>

      <section id="story" className="s-bg sec scroll-mt-[100px]" aria-label="Prue’s perspective">
        <div className="wrap space-y-24">
          {ABOUT_STORY.map((b, i) => (
            <article key={b.title} className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <h2 className="t-2" data-fade="">
                  {b.title}
                </h2>
                {i === 1 && <Pic image={IMG.cups} className="mt-8 aspect-[4/3]" zoom sizes="(min-width: 768px) 40vw, 100vw" />}
              </div>
              <div className="t-body-l sub space-y-5 md:col-span-6 md:col-start-7" data-fade="">
                {b.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <StepsRail title="I listen. I think strategically. I get things done." />

      <section id="help" className="s-bg sec scroll-mt-[100px]" aria-label="How I help and credentials">
        <div className="wrap grid gap-5 md:grid-cols-2">
          <div className="tile p-8 md:p-10" data-fade="">
            <h2 className="t-2">How I help.</h2>
            <ul className="mt-8 space-y-3">
              {HOW_I_HELP.map((h) => (
                <li key={h} className="border-t border-[var(--line)] pt-3 text-[19px]">
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <More href="/services">See all services</More>
            </div>
          </div>
          <div className="tile tile-dark p-8 md:p-10" data-fade="">
            <h2 className="t-2">Credentials.</h2>
            <ul className="mt-8 space-y-3">
              {CREDENTIALS.map((c) => (
                <li key={c} className="border-t border-white/15 pt-3 text-[19px]">
                  {c}
                </li>
              ))}
            </ul>
            <p className="sub mt-8">
              Founders, CEOs, business owners, family enterprises, boards, and private equity and venture-backed companies, nationwide and globally.
            </p>
          </div>
        </div>
      </section>

      <Quotes tone="gray" />
    </>
  );
}
