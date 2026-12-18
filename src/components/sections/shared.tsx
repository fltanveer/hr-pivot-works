import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLink, Arrow, BookButton, Check, Words } from "@/components/site/ui";
import { FAQ, SITE, STEPS, TESTIMONIALS, type Testimonial } from "@/content/site";
import { coverFor, formatDate, type Post } from "@/content/posts";
import { SERVICES } from "@/content/services";
import { FaqList } from "./FaqList";

export function SectionHead({
  eyebrow,
  title,
  lead,
  aside,
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  id?: string;
}) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-[720px]">
        {eyebrow && (
          <p className="eyebrow" data-reveal>
            {eyebrow}
          </p>
        )}
        <h2 id={id} className={`display text-4xl md:text-5xl ${eyebrow ? "mt-4" : ""}`} data-reveal>
          {title}
        </h2>
        {lead && (
          <p className="mt-5 max-w-[60ch] text-lg" data-reveal>
            {lead}
          </p>
        )}
      </div>
      {aside && (
        <div className="shrink-0" data-reveal>
          {aside}
        </div>
      )}
    </div>
  );
}

// One line icon per step, drawn on a 24 grid with the same 1.6 stroke and round joins.
const STEP_ICONS: string[][] = [
  // Listen: two speech bubbles
  ["M4 4.5h9a2 2 0 0 1 2 2V11a2 2 0 0 1-2 2H8.5L5.5 16v-3H4a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2Z", "M18 9h2a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2h-1v3l-3-3h-3.5"],
  // Assess: a magnifier over a small chart
  ["M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Z", "M15.5 15.5 21 21", "M8 12.5v-2M10.5 12.5V8M13 12.5v-3"],
  // Redesign: one block rerouted to another
  ["M4.5 3h3A1.5 1.5 0 0 1 9 4.5v3A1.5 1.5 0 0 1 7.5 9h-3A1.5 1.5 0 0 1 3 7.5v-3A1.5 1.5 0 0 1 4.5 3Z", "M16.5 15h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5v-3a1.5 1.5 0 0 1 1.5-1.5Z", "M9 6h6a3 3 0 0 1 3 3v6", "M15.5 12.5 18 15l2.5-2.5"],
  // Lead the Change: a flag
  ["M5 21V3.5", "M5 4h12.5l-2.5 4 2.5 4H5"],
  // Implement: a checklist
  ["M3.5 6 5 7.5 7.5 5", "M11 6h9.5", "M3.5 12 5 13.5 7.5 11", "M11 12h9.5", "M3.5 18 5 19.5 7.5 17", "M11 18h9.5"],
  // Sustain: a continuing cycle
  ["M20 12a8 8 0 0 1-14.2 5", "M4 12a8 8 0 0 1 14.2-5", "M18.5 3v4h-4", "M5.5 21v-4h4"],
];

function StepIcon({ index }: { index: number }) {
  return (
    <span className="step-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable="false">
        {STEP_ICONS[index].map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  );
}

/** The six steps. Numbered because it is a sequence. A light travels round the frame. */
export function ProcessSteps({ only, compact }: { only?: number[]; compact?: boolean }) {
  const steps = STEPS.map((s, i) => ({ ...s, i })).filter((s) => !only || only.includes(s.i));
  return (
    <div className="beam-border rounded-2xl">
    <ol className={`relative grid gap-px overflow-hidden rounded-[14px] bg-line sm:grid-cols-2 ${compact || steps.length % 3 !== 0 ? "" : "lg:grid-cols-3"}`}>
      {steps.map((s) => (
        <li key={s.name} className="step-cell flex flex-col bg-white p-6 md:p-8" data-reveal>
          <div className="flex items-start justify-between gap-4">
            <span className="display text-4xl tabular-nums text-teal-600">{String(s.i + 1).padStart(2, "0")}</span>
            <StepIcon index={s.i} />
          </div>
          <h3 className="mt-6 text-xl font-semibold">{s.name}</h3>
          <p className="mt-2 text-navy-700">{s.body}</p>
        </li>
      ))}
    </ol>
    </div>
  );
}

/** Services as a ruled list. One row per service, each its own page. */
export function ServiceRows({ exclude }: { exclude?: string }) {
  const list = SERVICES.filter((s) => s.slug !== exclude);
  return (
    <ul className="border-t border-line">
      {list.map((s) => (
        <li key={s.slug} data-reveal>
          <Link
            href={`/services/${s.slug}`}
            className="card-link group grid items-center gap-x-8 gap-y-2 border-b border-line py-6 transition-colors duration-200 hover:bg-mist md:grid-cols-12 md:px-4"
          >
            <h3 className="display text-2xl text-navy-900 md:col-span-5 md:text-3xl">{s.name}</h3>
            <p className="text-navy-700 md:col-span-6">{s.short}</p>
            <span className="hidden justify-self-end text-teal-600 md:col-span-1 md:block">
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function QuoteCard({ t, long, featured }: { t: Testimonial; long?: boolean; featured?: boolean }) {
  return (
    <figure className={`flex h-full flex-col ${featured ? "" : "card p-6 md:p-8"}`} data-reveal>
      <blockquote className={featured ? "display text-2xl leading-snug text-navy-900 md:text-[2rem] md:leading-[1.25]" : "text-lg text-navy-800"}>
        <p>“{long ? t.full : t.short}”</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4 pt-2">
        {t.photo && <Image src={t.photo} alt="" width={52} height={52} className="h-13 w-13 rounded-full object-cover" />}
        <div>
          <p className="font-semibold text-navy-900">{t.name}</p>
          <p className="text-sm text-navy-600">{t.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export function TestimonialsSection() {
  const [lead, ...rest] = TESTIMONIALS;
  return (
    <section className="section bg-mist" aria-labelledby="proof-title">
      <div className="container-site">
        <SectionHead
          id="proof-title"
          title={
            <>
              From leaders who have <em>worked with her.</em>
            </>
          }
          aside={<ArrowLink href="/testimonials">Read every testimonial</ArrowLink>}
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:pr-8">
            <QuoteCard t={lead} featured />
          </div>
          <div className="grid gap-6 lg:col-span-6">
            {rest.map((t) => (
              <QuoteCard key={t.name} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ indexes, title }: { indexes?: number[]; title?: ReactNode }) {
  const items = indexes ? indexes.map((i) => FAQ[i]) : FAQ;
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className="container-site grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-title" className="display text-4xl md:text-5xl" data-reveal>
            {title ?? (
              <>
                Questions business owners <em>often ask.</em>
              </>
            )}
          </h2>
          <p className="mt-5 text-navy-700" data-reveal>
            Something else on your mind? The first conversation is complimentary and confidential.
          </p>
          <div className="mt-6" data-reveal>
            <ArrowLink href="/contact">Ask Prue directly</ArrowLink>
          </div>
        </div>
        <div className="lg:col-span-8" data-reveal>
          <FaqList items={items} />
        </div>
      </div>
    </section>
  );
}

/** Closing call to action. The one place the deep navy gradient carries a section. */
export function ClosingCta({
  title,
  body,
}: {
  title?: ReactNode;
  body?: string;
}) {
  return (
    <section className="on-dark relative overflow-hidden text-white" style={{ background: "var(--gradient-deep-navy)" }} aria-labelledby="cta-title">
      <div className="container-site grid items-center gap-10 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <p className="eyebrow" data-reveal>
            Not sure where to start?
          </p>
          <h2 id="cta-title" className="display mt-4 text-5xl text-white md:text-6xl" data-reveal>
            {title ?? (
              <>
                Let’s <em>talk.</em>
              </>
            )}
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg text-navy-100" data-reveal>
            {body ?? "You don’t need to have all the answers. Sometimes an experienced, independent perspective is the best place to begin."}
          </p>
          <div className="mt-8 flex flex-col gap-x-6 gap-y-4 sm:flex-row sm:flex-wrap sm:items-center" data-reveal>
            <BookButton variant="light" className="sm:whitespace-nowrap" />
            <a href={`mailto:${SITE.email}`} className="link-arrow">
              Or email {SITE.email}
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-100" data-reveal>
            {["30 minutes", "Complimentary", "Confidential", "No commitment"].map((x) => (
              <li key={x} className="flex items-center gap-2">
                <Check className="text-cyan-200" />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5" data-reveal="fade">
          <Image
            src="/images/conversation.webp"
            alt="Two navy armchairs angled toward each other beside a small table with two cups"
            width={1024}
            height={576}
            sizes="(min-width: 1024px) 480px, 100vw"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/**
 * Hover tint for photo cards: a light gradient, deeper at the bottom and fading to
 * nothing at the top. Place inside a card with `focus-card relative isolate`.
 */
export function CardWave() {
  return <div aria-hidden className="focus-card-wave" />;
}

/** Article cover photograph. Decorative: the title beside it carries the meaning. */
export function PostCover({ post, alt = "", className = "", priority }: { post: Post; alt?: string; className?: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-mist ${className}`}>
      <Image src={post.cover ?? coverFor(post.slug)} alt={alt} fill loading={priority ? "eager" : undefined} sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
    </div>
  );
}

export function PostCard({ post, large }: { post: Post; large?: boolean }) {
  return (
    <article className="h-full" data-reveal>
      <Link href={`/insights/${post.slug}`} className={`card card-link focus-card group relative isolate flex h-full flex-col overflow-hidden ${large ? "lg:flex-row" : ""}`}>
        <CardWave />
        <PostCover post={post} className={large ? "aspect-[16/10] lg:aspect-auto lg:w-1/2" : "aspect-[16/10]"} />
        <div className={`flex flex-1 flex-col p-6 ${large ? "lg:w-1/2 lg:p-10" : ""}`}>
          <p className="text-sm text-navy-600">
            <span className="font-semibold text-teal-700">{post.category}</span>
            <span aria-hidden> · </span>
            <time dateTime={post.published}>{formatDate(post.published)}</time>
          </p>
          <h3 className={`display mt-3 text-navy-900 ${large ? "text-3xl md:text-4xl" : "text-2xl"}`}>{post.title}</h3>
          <p className={`mt-3 text-navy-700 ${large ? "" : "line-clamp-3"}`}>{post.excerpt}</p>
          <p className="link-arrow mt-auto pt-6">
            Read the article
            <Arrow />
          </p>
        </div>
      </Link>
    </article>
  );
}

// Each path repeats every 1440 units, half its width, so sliding it by 50% loops without a seam.
const WAVES = [
  { d: "M0 190C240 110 480 110 720 190S1200 270 1440 190 1920 110 2160 190 2640 270 2880 190V320H0Z", fill: "#3e95cb", opacity: 0.22, speed: 46, height: "h-[58%]" },
  { d: "M0 210C180 150 540 270 720 210S1260 150 1440 210 1980 270 2160 210 2700 150 2880 210V320H0Z", fill: "#0396a8", opacity: 0.28, speed: 31, height: "h-[46%]" },
  { d: "M0 240C300 190 420 290 720 240S1140 190 1440 240 1860 290 2160 240 2580 190 2880 240V320H0Z", fill: "#aaebed", opacity: 0.16, speed: 22, height: "h-[34%]" },
];

/**
 * Three translucent swells rolling across the foot of a navy band, each at its own speed.
 * `pace` above 1 moves them faster.
 */
export function Swells({ pace = 1 }: { pace?: number }) {
  return WAVES.map((w) => (
    <svg
      key={w.speed}
      aria-hidden
      className={`statement-wave pointer-events-none absolute bottom-0 left-0 w-[200%] ${w.height}`}
      style={{ animationDuration: `${Math.round(w.speed / pace)}s`, opacity: w.opacity }}
      viewBox="0 0 2880 320"
      preserveAspectRatio="none"
      focusable="false"
    >
      <path d={w.d} fill={w.fill} />
    </svg>
  ));
}

/**
 * The statement band: one belief, set large over brand imagery.
 * A navy-to-teal overlay keeps the text side calm and the type at full contrast
 * whatever the photograph does underneath.
 */
export function Statement({
  text,
  emphasis,
  attribution,
  image = "/images/statement-waves.webp",
  label,
}: {
  text: string;
  emphasis: string;
  attribution?: string;
  image?: string;
  label: string;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy-900 text-white" aria-label={label}>
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        {/* The photograph drifts very slowly; three translucent swells roll across it at different speeds. */}
        <div className="statement-drift absolute -inset-[6%]">
          <Image src={image} alt="" fill sizes="110vw" className="object-cover object-bottom" />
        </div>
        <Swells />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgb(1 39 78 / 0.96) 0%, rgb(1 39 78 / 0.86) 42%, rgb(10 58 107 / 0.5) 72%, rgb(0 108 122 / 0.28) 100%)",
          }}
        />
        {/* On narrow screens the text spans the full width, so the whole image is quietened. */}
        <div className="absolute inset-0 bg-navy-900/60 md:hidden" />
      </div>
      <div className="container-site py-24 lg:py-36">
        <span aria-hidden className="mb-8 block h-px w-16 bg-cyan-200" data-reveal="fade" />
        <Words className="display max-w-[980px] text-4xl leading-[1.12] text-white md:text-6xl md:leading-[1.08]" text={text} emphasis={emphasis} />
        {attribution && (
          <p className="mt-10 max-w-[980px] text-navy-100" data-reveal>
            {attribution}
          </p>
        )}
      </div>
    </section>
  );
}
