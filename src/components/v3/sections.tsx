import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { POSTS, coverFor, formatDate, type Post } from "@/content/posts";
import { SERVICES } from "@/content/services";
import { AUDIENCES, CREDENTIALS, CTA, FAQ, TESTIMONIALS } from "@/content/site";
import { AUDIENCE_IMG, SERVICE_IMG, v3 } from "@/content/v3";
import { ArrowRight, Bloom, BookBtn, Eyebrow, Pic, Tonal } from "./ui";

/** Credentials as certification badges, under the hero on the hero background. */
export function TrustStrip() {
  return (
    <div className="wrap relative mt-20 flex flex-col items-center gap-5 text-center" data-up="">
      <Eyebrow>Working with founders, CEOs and boards for 25+ years</Eyebrow>
      <div className="flex flex-wrap justify-center gap-2.5">
        {CREDENTIALS.map((c) => (
          <span key={c} className="cert">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ServiceGrid({ exclude, priority }: { exclude?: string; priority?: boolean }) {
  const list = SERVICES.filter((s) => s.slug !== exclude);
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => (
        <Link
          key={s.slug}
          href={v3(`/services/${s.slug}`)}
          className={`card lift group flex flex-col overflow-hidden ${!exclude && i === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}
          data-up=""
        >
          <div className={`pic !rounded-none ${!exclude && i === 0 ? "aspect-[16/10] lg:aspect-auto lg:flex-1" : "aspect-[16/9]"}`}>
            <Image
              src={SERVICE_IMG[s.slug].src}
              alt=""
              width={SERVICE_IMG[s.slug].w}
              height={SERVICE_IMG[s.slug].h}
              sizes="(min-width: 1024px) 33vw, 100vw"
              loading={priority && i === 0 ? "eager" : undefined}
              quality={priority && i === 0 ? 85 : undefined}
              className="transition-transform duration-700 [transition-timing-function:var(--ease)] group-hover:scale-[1.04]"
            />
          </div>
          <div className={`flex flex-col gap-3 p-6 ${!exclude && i === 0 ? "" : "flex-1"}`}>
            <h3 className="h3">{s.name}</h3>
            <p className="dim text-[15px]">{s.short}</p>
            <span className="link mt-auto pt-2">
              Learn more <ArrowRight size={14} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Audiences() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {AUDIENCES.map((a, i) => (
        <article key={a.title} className="card overflow-hidden" data-up="">
          <Pic image={AUDIENCE_IMG[i]} className="aspect-[4/3] !rounded-none" sizes="(min-width: 768px) 33vw, 100vw" />
          <div className="p-6">
            <h3 className="h3">{a.title}</h3>
            <p className="dim mt-3 text-[15px]">{a.body}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Testimonials() {
  const [lead, ...rest] = TESTIMONIALS;
  return (
    <section className="sec spot relative overflow-clip" aria-labelledby="t-title">
      <Bloom className="-bottom-96 -left-60" size={700} alt />
      <div className="wrap relative">
        <Eyebrow>In their words</Eyebrow>
        <h2 id="t-title" className="sr-only">
          Testimonials
        </h2>
        <figure className="mt-8 max-w-[46ch]" data-up="">
          <blockquote className="disp !text-[clamp(28px,3vw,44px)] !leading-[1.12]">“{lead.short.split(". ").slice(-1)[0]}”</blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            {lead.photo && <Image src={lead.photo} alt="" width={96} height={96} className="size-12 rounded-full object-cover" />}
            <span>
              <span className="block font-medium">{lead.name}</span>
              <span className="mute block text-[13px]">{lead.role}</span>
            </span>
          </figcaption>
        </figure>
        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {rest.map((t) => (
            <figure key={t.name} className="glass p-7" data-up="">
              <blockquote className="text-[17px] leading-relaxed">“{t.short}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {t.photo && <Image src={t.photo} alt="" width={80} height={80} className="size-10 rounded-full object-cover" />}
                <span>
                  <span className="block text-[15px] font-medium">{t.name}</span>
                  <span className="mute block text-[13px]">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ indexes, l1 = "Questions owners ask,", l2 = "answered plainly." }: { indexes?: number[]; l1?: string; l2?: string }) {
  const items = indexes ? indexes.map((i) => FAQ[i]) : FAQ;
  return (
    <section className="paper sec" aria-labelledby="faq-title">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>FAQ</Eyebrow>
          <Tonal id="faq-title" l1={l1} l2={l2} className="h2 mt-5" />
        </div>
        <div className="lg:col-span-8">
          {items.map((f) => (
            <details key={f.q} className="q card">
              <summary>
                {f.q}
                <span className="pm" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 12 12">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <div className="dim space-y-3 px-6 pb-6 text-[15px]">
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

/** Articles as a digest card: one row per post, category pill, muted date. */
export function Digest({ posts = POSTS.slice(0, 4), title = "From the Field" }: { posts?: Post[]; title?: string }) {
  return (
    <div className="card overflow-hidden" data-up="">
      <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-4">
        <p className="text-[15px] font-medium">{title}</p>
        <span className="badge !h-7 !text-[12px]">
          <span className="dot" />
          {POSTS.length} articles
        </span>
      </div>
      <ul>
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-[var(--line)] last:border-0">
            <Link href={v3(`/insights/${p.slug}`)} className="group flex items-center gap-5 px-6 py-5 transition-colors hover:bg-[rgb(255_255_255/0.03)]">
              <span className="pic !rounded-[10px] size-16 shrink-0">
                <Image src={coverFor(p.slug)} alt="" width={1024} height={576} sizes="64px" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[16px] leading-snug font-medium tracking-[-0.015em]">{p.title}</span>
                <span className="mute mt-1.5 block text-[13px]">
                  {p.category} · {formatDate(p.published)} · {p.minutes} min
                </span>
              </span>
              <ArrowRight size={16} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PostTile({ post, big }: { post: Post; big?: boolean }) {
  return (
    <Link href={v3(`/insights/${post.slug}`)} className="card lift group block overflow-hidden" data-up="">
      <div className={`pic !rounded-none ${big ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        <Image
          src={coverFor(post.slug)}
          alt=""
          width={1024}
          height={576}
          sizes={big ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className="transition-transform duration-700 [transition-timing-function:var(--ease)] group-hover:scale-[1.04]"
        />
      </div>
      <div className="p-6">
        <p className="mono">
          {post.category} · {formatDate(post.published)}
        </p>
        <h3 className={`mt-3 font-medium tracking-[-0.025em] text-balance ${big ? "text-[clamp(24px,2.4vw,34px)] leading-[1.15]" : "text-[19px] leading-snug"}`}>
          {post.title}
        </h3>
      </div>
    </Link>
  );
}

/** Closing CTA: back to the hero mood, one headline, one button. */
export function FinalCta({ l1 = "You don’t need all the answers.", l2 = "Start with a conversation." }: { l1?: string; l2?: string }) {
  return (
    <section className="sec spot grain relative overflow-clip text-center" aria-label="Book a conversation">
      <Bloom className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" size={900} />
      <div className="wrap relative flex flex-col items-center">
        <Eyebrow>{CTA.note}</Eyebrow>
        <Tonal l1={l1} l2={l2} className="disp mt-6 max-w-[18ch]" />
        <div className="mt-10" data-up="">
          <BookBtn label={CTA.full} />
        </div>
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  l1,
  l2,
  id,
  aside,
}: {
  eyebrow: string;
  l1: string;
  l2?: string;
  id?: string;
  aside?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-8">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Tonal id={id} l1={l1} l2={l2} className="disp mt-5 max-w-[20ch]" />
      </div>
      {aside && <div data-up="">{aside}</div>}
    </div>
  );
}
