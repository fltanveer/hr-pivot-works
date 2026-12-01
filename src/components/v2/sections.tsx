import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { POSTS, coverFor, formatDate, type Post } from "@/content/posts";
import { AUDIENCES, FAQ, STEPS, TESTIMONIALS } from "@/content/site";
import { AUDIENCE_IMG, v2 } from "@/content/v2";
import { ArrowUpRight, Frame, Label, Lines, PivotMark } from "./ui";

/** Words that brighten as the reader scrolls past them. */
export function ScrubWords({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p className={className} data-scrub-words="">
      {words.map((w, i) => (
        <Fragment key={i}>
          <span data-w="">{w}</span>{" "}
        </Fragment>
      ))}
    </p>
  );
}

/** The six steps. Pinned and scrolled sideways on desktop, swipeable on smaller screens. */
export function Steps({ only, title }: { only?: number[]; title?: ReactNode[] }) {
  const steps = STEPS.map((s, i) => ({ ...s, n: i + 1 })).filter((_, i) => !only || only.includes(i));
  return (
    <section className="night overflow-hidden" data-hscroll="" aria-labelledby="steps-title">
      <div className="flex min-h-dvh flex-col justify-center gap-12 py-24 lg:py-16">
        <div className="wrap flex w-full flex-wrap items-end justify-between gap-8">
          <div>
            <Label className="text-[var(--on-night-2)]">How I work</Label>
            <Lines id="steps-title" lines={title ?? ["Six steps.", <span key="u" className="hl">Use what you need.</span>]} className="d d-l mt-6" />
          </div>
          <p className="max-w-[36ch] text-[var(--on-night-2)]">
            Listen to Sustain. Some clients need one step, some need all six. You don’t have to go through a program.
          </p>
        </div>
        <div className="hs-track" data-track="">
          {steps.map((s) => (
            <article key={s.name} className="hs-panel">
              <div className="flex items-start justify-between">
                <span className="d text-[clamp(72px,9vw,150px)] leading-none tabular-nums">{String(s.n).padStart(2, "0")}</span>
                <PivotMark size={44} className="!text-current opacity-80" />
              </div>
              <div>
                <h3 className="d d-m">{s.name}</h3>
                <p className="mt-4 max-w-[40ch] opacity-80">{s.body}</p>
              </div>
            </article>
          ))}
          <div className="w-[var(--pad)] shrink-0" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

export function Audiences() {
  return (
    <div className="grid gap-px md:grid-cols-3">
      {AUDIENCES.map((a, i) => (
        <article key={a.title} className="group">
          <Frame image={AUDIENCE_IMG[i]} className="aspect-[4/5] rounded-[4px]" sizes="(min-width: 768px) 33vw, 100vw" />
          <h3 className="d d-s mt-6">{a.title}</h3>
          <p className="mt-3 max-w-[40ch] opacity-75" data-rise="">
            {a.body}
          </p>
        </article>
      ))}
    </div>
  );
}

export function Testimonials({ dark = false }: { dark?: boolean }) {
  const [lead, ...rest] = TESTIMONIALS;
  return (
    <section className={`${dark ? "night" : "bone"} sec`} aria-labelledby="t-title">
      <div className="wrap">
        <Label className="muted">In their words</Label>
        <h2 id="t-title" className="sr-only">
          Testimonials
        </h2>
        <figure className="mt-10 grid gap-10 lg:grid-cols-12">
          <blockquote className="lg:col-span-10">
            <Lines
              as="p"
              className="text-[clamp(30px,4.2vw,72px)] font-medium leading-[1.06] tracking-[-0.03em]"
              lines={["“She can be counted on to accurately assess HR and other problems and provide insight and tools for solving them.”"]}
            />
          </blockquote>
          <figcaption className="flex items-center gap-5 lg:col-span-12" data-rise="">
            {lead.photo && <Image src={lead.photo} alt="" width={120} height={120} className="size-16 rounded-full object-cover grayscale" />}
            <span>
              <span className="block text-lg font-semibold">{lead.name}</span>
              <span className="muted block max-w-[60ch] text-sm">{lead.role}</span>
            </span>
          </figcaption>
        </figure>
        <div className="mt-24 grid gap-12 md:grid-cols-2">
          {rest.map((t) => (
            <figure key={t.name} className={`border-t pt-8 ${dark ? "border-[var(--line-night)]" : "border-[var(--line)]"}`} data-rise="">
              <blockquote className="text-xl leading-snug font-medium">“{t.short}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                {t.photo && <Image src={t.photo} alt="" width={96} height={96} className="size-12 rounded-full object-cover grayscale" />}
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="muted block text-sm">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ indexes, title = ["Questions", "owners ask."] }: { indexes?: number[]; title?: ReactNode[] }) {
  const items = indexes ? indexes.map((i) => FAQ[i]) : FAQ;
  return (
    <section className="bone sec" aria-labelledby="faq-title">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Label className="muted">FAQ</Label>
          <Lines id="faq-title" lines={title} className="d d-l mt-6" />
        </div>
        <div className="lg:col-span-8">
          {items.map((f) => (
            <details key={f.q} className="faq2">
              <summary>
                {f.q}
                <span className="plus" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16">
                    <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </span>
              </summary>
              <div className="space-y-4 pb-8 text-lg text-[var(--ink-2)]">
                {f.a.map((p) => (
                  <p key={p} className="max-w-[64ch]">
                    {p}
                  </p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PostCard({ post, big }: { post: Post; big?: boolean }) {
  return (
    <Link href={v2(`/insights/${post.slug}`)} className="group block">
      <div className={`frame rounded-[4px] ${big ? "aspect-[16/10]" : "aspect-[4/3]"}`} data-wipe="">
        <Image
          src={coverFor(post.slug)}
          alt=""
          width={1024}
          height={576}
          sizes={big ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, 100vw"}
          className="transition-transform duration-[1.2s] [transition-timing-function:var(--ease)] group-hover:scale-[1.06]"
        />
        <span className="absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-[var(--signal)] text-[var(--signal-ink)] opacity-0 transition duration-500 [transition-timing-function:var(--ease)] group-hover:rotate-0 group-hover:opacity-100 rotate-90">
          <ArrowUpRight />
        </span>
      </div>
      <p className="label muted mt-5">
        {post.category} · {formatDate(post.published)}
      </p>
      <h3 className={`mt-3 font-semibold tracking-[-0.02em] text-balance ${big ? "text-[clamp(26px,2.6vw,42px)] leading-[1.08]" : "text-2xl leading-tight"}`}>
        {post.title}
      </h3>
    </Link>
  );
}

export function LatestPosts({ exclude, count = 3 }: { exclude?: string; count?: number }) {
  const posts = POSTS.filter((p) => p.slug !== exclude).slice(0, count);
  return (
    <div className="grid gap-x-8 gap-y-16 md:grid-cols-3">
      {posts.map((p) => (
        <PostCard key={p.slug} post={p} />
      ))}
    </div>
  );
}
