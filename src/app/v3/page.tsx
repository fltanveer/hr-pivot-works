import Image from "next/image";
import Link from "next/link";
import { Audiences, Digest, Faq, FinalCta, SectionHead, ServiceGrid, Testimonials, TrustStrip } from "@/components/v3/sections";
import { Story } from "@/components/v3/Story";
import { Bloom, BookBtn, Eyebrow, Ghost, More, Pic, Tonal } from "@/components/v3/ui";
import { SERVICES } from "@/content/services";
import { FOCUS_AREAS, HERO, NUMBERS } from "@/content/home-first-copy";
import { SITE } from "@/content/site";
import { FOCUS_IMG, IMG, SURFACED, v3 } from "@/content/v3";
import { pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({ title: "AI won’t transform your business. Your people will.", description: SITE.description, path: "/" }),
  title: { absolute: "HR Pivot Works | AI won’t transform your business. Your people will." },
};

const ai = SERVICES.find((s) => s.slug === "ai-and-workflow-transformation")!;

export default function V3Home() {
  return (
    <>
      {/* ---------- Hero: conversation hero ---------- */}
      <section className="spot grain relative overflow-clip pt-44 md:pt-52" aria-labelledby="hero-title">
        <Bloom className="-top-72 left-1/2 -translate-x-1/2" size={980} />
        <div className="wrap relative flex flex-col items-center text-center">
          <span className="badge" data-up="">
            <span className="dot" />
            {HERO.eyebrow}
          </span>
          <Tonal as="h1" id="hero-title" l1={HERO.h1[0]} l2={HERO.h1[1]} className="disp-xl mt-8 max-w-[15ch]" />
          <p className="body-lg dim mt-8 max-w-[44ch]" data-up="">
            {HERO.standfirst}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3" data-up="">
            <BookBtn />
            <Ghost href="/how-i-work">How I work</Ghost>
          </div>
        </div>

        <div className="wrap relative mt-20">
          <div className="window aspect-[16/10] md:aspect-[16/8]">
            <Image
              src={IMG.hero.src}
              alt={IMG.hero.alt}
              width={IMG.hero.w}
              height={IMG.hero.h}
              loading="eager"
              sizes="(min-width: 1280px) 1240px, 100vw"
              data-zoom=""
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgb(2_20_40/0.75)] via-transparent to-transparent" />
          </div>
          {/* Conversation fragments floating over the scene. Both lines come from the About page. */}
          <div className="glass float absolute top-[10%] left-[3%] max-w-[290px] p-4 text-left max-md:hidden">
            <p className="mono">An employee, when AI comes up</p>
            <p className="mt-2 text-[17px] font-medium">“Is my job safe?”</p>
          </div>
          <div className="glass float f2 absolute right-[3%] bottom-[14%] max-w-[340px] p-4 text-left max-md:hidden">
            <div className="flex items-center gap-3">
              <Image src="/people/prue-sinclair.webp" alt="" width={64} height={64} className="size-8 rounded-full object-cover" />
              <p className="mono">Prue · What she believes</p>
            </div>
            <p className="mt-3 text-[16px] leading-snug">Communication isn’t just about talking to your people. It’s about listening to them.</p>
          </div>
          <div className="float f3 absolute bottom-[7%] left-[3%] flex flex-wrap gap-2 max-md:hidden">
            <span className="badge glass">
              <span className="dot" />
              Confidential
            </span>
            <span className="badge glass">30 min · Complimentary</span>
            <span className="badge glass">{SITE.areas.join(" · ")}</span>
          </div>
        </div>
        <TrustStrip />
        <div className="h-24 md:h-32" />
      </section>

      {/* ---------- Value row ---------- */}
      <section className="sec relative" aria-labelledby="focus-title">
        <div className="wrap">
          <SectionHead id="focus-title" eyebrow="Where I come in" l1="Three moments" l2="that decide a business." aside={<More href="/services">All services</More>} />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {FOCUS_AREAS.map((f, i) => (
              <Link key={f.title} href={v3(f.href)} className="card lift group flex flex-col overflow-hidden" data-up="">
                <Pic image={FOCUS_IMG[i]} className="aspect-[4/3] !rounded-none" sizes="(min-width: 768px) 33vw, 100vw" />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h3 className="h3">{f.title}</h3>
                  <p className="dim text-[15px]">{f.body}</p>
                  <span className="link mt-auto pt-2">{f.link} →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Light proof: what listening surfaces ---------- */}
      <section className="paper sec relative overflow-clip" aria-labelledby="proof-title">
        <div className="wrap grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Listening & workforce insight</Eyebrow>
            <Tonal id="proof-title" l1="What leaders believe," l2="and what people live." className="disp mt-5" />
            <p className="body-lg dim mt-6 max-w-[44ch]" data-up="">
              What appears in a report or job description doesn’t always reflect what’s happening day to day. I listen to your employees, speak with
              leadership and examine workflows.
            </p>
            <div className="mt-8" data-up="">
              <More href="/services/listening-and-workforce-insight">Listening & workforce insight</More>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card p-6" data-up="">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[15px] font-medium">What listening surfaces</p>
                  <span className="badge !h-7 !border-transparent !bg-[var(--paper)] !text-[12px]">
                    <span className="dot amber" />
                    Confidential
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {SURFACED.map((s) => (
                    <li key={s} className="flex items-center justify-between rounded-[10px] bg-[var(--paper)] px-4 py-3 text-[15px]">
                      {s}
                      <span className="dot amber" />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card p-6 sm:mt-14" data-up="">
                <p className="mono">AI & workflow transformation</p>
                <p className="mt-3 text-[15px] font-medium">{ai.tagline}</p>
                <ul className="mt-5 space-y-3">
                  {ai.points?.map((p, i) => (
                    <li key={p} className="flex gap-3 text-[14px]">
                      <span className="mono mt-0.5 !text-[var(--paper-text)]">{String(i + 1).padStart(2, "0")}</span>
                      <span className="dim">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <dl className="wrap mt-24 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-[var(--line)] pt-14 lg:grid-cols-4">
          {NUMBERS.map((n) => (
            <div key={n.label} data-up="">
              <dt className="mono">{n.unit}</dt>
              <dd>
                <span className="stat mt-3 block">{n.value}</span>
                <span className="dim mt-3 block max-w-[24ch] text-[14px]">{n.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- Scroll story: six steps ---------- */}
      <section className="sec relative overflow-clip" aria-labelledby="steps-title">
        <Bloom className="top-1/3 -left-96" size={760} alt />
        <div className="wrap relative">
          <SectionHead id="steps-title" eyebrow="How I work" l1="Six steps." l2="Use only what you need." aside={<More href="/how-i-work">How I work</More>} />
          <div className="mt-14">
            <Story />
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="sec relative" aria-labelledby="svc-title">
        <div className="wrap">
          <SectionHead id="svc-title" eyebrow="Services" l1="Practical help" l2="for the decisions that matter." />
          <div className="mt-14">
            <ServiceGrid />
          </div>
        </div>
      </section>

      {/* ---------- Who ---------- */}
      <section className="sec relative border-t border-[var(--line)]" aria-labelledby="who-title">
        <div className="wrap">
          <SectionHead
            id="who-title"
            eyebrow="Who I work with"
            l1="Small and growing businesses,"
            l2="5 to 200 people."
            aside={<More href="/who-i-work-with">Who I work with</More>}
          />
          <div className="mt-14">
            <Audiences />
          </div>
        </div>
      </section>

      <Testimonials />

      {/* ---------- Insights ---------- */}
      <section className="sec relative" aria-labelledby="ins-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead id="ins-title" eyebrow="Leadership & people insight" l1="Notes from" l2="the field." />
            <p className="body-lg dim mt-6 max-w-[40ch]" data-up="">
              Real experiences, practical insights and fresh perspectives on leadership, people and AI at work.
            </p>
            <div className="mt-8" data-up="">
              <More href="/insights">All articles</More>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Digest />
          </div>
        </div>
      </section>

      <Faq indexes={[0, 3, 5, 7]} />
      <FinalCta />
    </>
  );
}
