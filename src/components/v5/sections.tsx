import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { POSTS, coverFor, formatDate, type Post } from "@/content/posts";
import { SERVICES } from "@/content/services";
import { NUMBERS } from "@/content/home-first-copy";
import { AUDIENCES, CTA, FAQ, PEOPLE, STEPS, TESTIMONIALS } from "@/content/site";
import { AUDIENCE_IMG, BRAND_SHAPES, RING, SERVICE_IMG, STEP_IMG, STORY_LABEL, v5 } from "@/content/v5";
import { Arrow, BookBtn, Chip, SectionHead } from "./ui";

/** The four figures the site states, in a ruled row. */
export function Stats() {
  return (
    <dl className="stats grid sm:grid-cols-2 md:grid-cols-4">
      {NUMBERS.map((n) => (
        <div key={n.label} className="px-0 py-6 md:px-8 md:py-2 md:first:pl-0" data-rise="">
          <dt className="sr-only">{n.label}</dt>
          <dd>
            <span className="kpi block">{n.value}</span>
            <span className="title mt-3 block !text-[17px]">{n.unit}</span>
            <span className="muted mt-1 block max-w-[24ch] text-[14px]">{n.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Services as a grid; the last tile is dark and carries the claim. */
export function ServiceGrid({ exclude, priority }: { exclude?: string; priority?: boolean }) {
  const list = SERVICES.filter((s) => s.slug !== exclude);
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((s, i) => (
        <Link key={s.slug} href={v5(`/services/${s.slug}`)} className="card lift group flex flex-col overflow-hidden" data-rise="">
          <div className="photo !rounded-none aspect-[4/3]">
            <Image
              src={SERVICE_IMG[s.slug].src}
              alt=""
              width={SERVICE_IMG[s.slug].w}
              height={SERVICE_IMG[s.slug].h}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              loading={priority && i < 2 ? "eager" : undefined}
            />
          </div>
          <div className="flex flex-1 flex-col gap-2 p-6">
            <h3 className="title">{s.name}</h3>
            <p className="muted text-[15px]">{s.short}</p>
            <span className="corner mt-auto grid size-10 place-items-center self-end rounded-full bg-[var(--mist-2)] text-[var(--ink)]">
              <Arrow />
            </span>
          </div>
        </Link>
      ))}
      {!exclude && (
        <div className="card-dark flex flex-col justify-between gap-8 p-8" data-rise="">
          <p className="eyebrow !text-[#92a3b9]">Why owners call</p>
          <p className="heading !text-white">
            Experienced judgment. <span className="text-[var(--cyan)]">Practical action.</span>
          </p>
          <BookBtn />
        </div>
      )}
    </div>
  );
}

/** The six steps as photo cards; one card held dark to mark where most work starts. */
export function Steps({ only }: { only?: number[] }) {
  const steps = STEPS.map((s, i) => ({ ...s, i })).filter((s) => !only || only.includes(s.i));
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((s) => {
        const dark = s.i === 0;
        const img = STEP_IMG[s.i];
        return (
          <li key={s.name} className={`${dark ? "card-dark" : "card"} flex flex-col overflow-hidden`} data-rise="">
            <div className="relative">
              <div className="photo !rounded-none aspect-[16/10]">
                <Image src={img.src} alt="" width={img.w} height={img.h} sizes="(min-width: 1024px) 33vw, 100vw" />
              </div>
              <span className="chip absolute top-4 left-4 !border-transparent">Step {s.i + 1}</span>
            </div>
            <div className="p-6">
              <h3 className="title">{s.name}</h3>
              <p className={`mt-2 text-[15px] ${dark ? "text-[#c7daf0]" : "muted"}`}>{s.body}</p>
              {dark && <p className="mt-4 text-[13px] font-semibold text-[var(--cyan)]">Where every engagement starts</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function Audiences() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {AUDIENCES.map((a, i) => (
        <article key={a.title} className="card overflow-hidden" data-rise="">
          <div className="photo !rounded-none aspect-[4/3]">
            <Image src={AUDIENCE_IMG[i].src} alt={AUDIENCE_IMG[i].alt} width={AUDIENCE_IMG[i].w} height={AUDIENCE_IMG[i].h} sizes="(min-width: 768px) 33vw, 100vw" />
          </div>
          <div className="p-6">
            <h3 className="title">{a.title}</h3>
            <p className="muted mt-2 text-[15px]">{a.body}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Named partners: real people with the work they bring. */
export function Partners() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {PEOPLE.map((p, i) => (
        <Link key={p.slug} href={v5(`/partners-and-advisors#${p.slug}`)} className="card lift group overflow-hidden" data-rise="">
          <div className="aspect-[4/5] overflow-hidden" style={{ background: BRAND_SHAPES[i % BRAND_SHAPES.length] }}>
            <Image src={p.photo} alt={p.name} width={600} height={750} sizes="(min-width: 1024px) 25vw, 50vw" className="size-full object-cover" />
          </div>
          <div className="p-5">
            <h3 className="title !text-[18px]">{p.name}</h3>
            <p className="muted mt-1 line-clamp-2 text-[13.5px]">{p.role}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** Testimonials as story cards that name the situation, so readers find their own case. */
export function Stories() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {TESTIMONIALS.map((t, i) => (
        <figure key={t.name} className={`${i === 0 ? "card-dark" : "card"} flex flex-col gap-6 p-7`} data-rise="">
          <Chip className={i === 0 ? "!border-white/15 !bg-white/10 !text-white" : ""}>{STORY_LABEL[t.name]}</Chip>
          <blockquote className={`text-[17px] leading-relaxed ${i === 0 ? "text-white" : "text-[var(--ink)]"}`}>“{t.short}”</blockquote>
          <figcaption className="mt-auto flex items-center gap-3">
            {t.photo && <Image src={t.photo} alt="" width={96} height={96} className="size-12 rounded-full object-cover" />}
            <span>
              <span className={`block font-semibold ${i === 0 ? "text-white" : "text-[var(--ink)]"}`}>{t.name}</span>
              <span className={`block text-[13px] ${i === 0 ? "text-[#92a3b9]" : "muted"}`}>{t.role}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Faq({ indexes, claim = "Questions?", proof = "Straight answers." }: { indexes?: number[]; claim?: ReactNode; proof?: ReactNode }) {
  const items = indexes ? indexes.map((i) => FAQ[i]) : FAQ;
  return (
    <section className="sec s-mist" aria-labelledby="faq-title">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead id="faq-title" eyebrow="FAQ" claim={claim} proof={proof} />
        </div>
        <div className="lg:col-span-8">
          {items.map((f) => (
            <details key={f.q} className="faq">
              <summary>
                {f.q}
                <span className="sq" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 12 12">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <div className="space-y-3 px-[22px] pb-6 text-[15.5px]">
                {f.a.map((p) => (
                  <p key={p} className="max-w-[66ch]">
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

export function PostCard({ post, big, priority }: { post: Post; big?: boolean; priority?: boolean }) {
  return (
    <Link href={v5(`/insights/${post.slug}`)} className="card lift group block overflow-hidden" data-rise="">
      <div className={`photo !rounded-none ${big ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        <Image
          src={coverFor(post.slug)}
          alt=""
          width={1024}
          height={576}
          loading={priority ? "eager" : undefined}
          sizes={big ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
        />
      </div>
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Chip>{post.category}</Chip>
          <span className="muted text-[13px]">
            {formatDate(post.published)} · {post.minutes} min
          </span>
        </div>
        <h3 className={`title mt-4 ${big ? "!text-[clamp(24px,2.4vw,34px)]" : ""}`}>{post.title}</h3>
      </div>
    </Link>
  );
}

export function LatestPosts({ exclude }: { exclude?: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {POSTS.filter((p) => p.slug !== exclude)
        .slice(0, 3)
        .map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
    </div>
  );
}

/**
 * Closing CTA: dark navy, contour lines, the real people the site names in a ring
 * on brand-colour circles, one headline and one button in the middle.
 */
export function ClosingRing({ claim = "Start with", proof = "a conversation." }: { claim?: string; proof?: string }) {
  const n = RING.length;
  return (
    <section className="s-night contours relative overflow-clip" aria-labelledby="close-title">
      <div className="wrap relative flex min-h-[760px] items-center justify-center py-28 md:min-h-[860px]">
        <div aria-hidden="true" className="absolute inset-0 max-md:hidden">
          {RING.map((p, i) => {
            const a = (i / n) * Math.PI * 2 - Math.PI / 2;
            return (
              <div
                key={p.name}
                className="ring-face"
                style={{ left: `${50 + Math.cos(a) * 40}%`, top: `${50 + Math.sin(a) * 34}%`, background: BRAND_SHAPES[i % BRAND_SHAPES.length] }}
                data-pop=""
              >
                <Image src={p.photo} alt="" width={240} height={240} sizes="120px" />
              </div>
            );
          })}
        </div>
        <div className="relative flex max-w-[620px] flex-col items-center rounded-[48%_52%_46%_54%/52%_44%_56%_48%] bg-[var(--night-2)] px-10 py-20 text-center md:px-20">
          <p className="eyebrow">{CTA.note}</p>
          <h2 id="close-title" className="d-l mt-5 !text-[clamp(36px,4vw,60px)]" data-rise="">
            {claim}
            <br />
            <span className="proof">{proof}</span>
          </h2>
          <div className="mt-9" data-rise="">
            <BookBtn label={CTA.full} />
          </div>
        </div>
      </div>
    </section>
  );
}

