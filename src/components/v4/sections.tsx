import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SERVICES } from "@/content/services";
import { POSTS, coverFor, formatDate, type Post } from "@/content/posts";
import { AUDIENCES, FAQ, STEPS, TESTIMONIALS } from "@/content/site";
import { SERVICE_IMG, STEP_IMG, v4 } from "@/content/v4";
import { Rail } from "./Rail";
import { Chevron, More } from "./ui";

/** "Get to know the six steps." Snap carousel of tall cards. */
export function StepsRail({ only, title = "Get to know the six steps." }: { only?: number[]; title?: string }) {
  const steps = STEPS.map((s, i) => ({ ...s, n: i + 1, img: STEP_IMG[i] })).filter((_, i) => !only || only.includes(i));
  return (
    <section className="s-gray sec overflow-hidden" aria-labelledby="steps-title">
      <div className="wrap">
        <h2 id="steps-title" className="t-2" data-fade="">
          {title}
        </h2>
      </div>
      <div className="mt-12">
        <Rail label="The six steps">
          {steps.map((s) => (
            <article key={s.name} className="tile tile-white flex h-[540px] w-[min(82vw,372px)] flex-col">
              <div className="p-8 pb-0">
                <p className="t-small font-semibold text-[var(--ink-2)]">Step {s.n}</p>
                <h3 className="t-3 mt-2">{s.name}</h3>
                <p className="mt-3 text-[15px] leading-[1.45] text-[var(--ink-2)]">{s.body}</p>
              </div>
              <div className="relative mt-auto h-[220px] overflow-hidden">
                <Image src={s.img.src} alt="" width={s.img.w} height={s.img.h} sizes="372px" className="h-full w-full object-cover" />
              </div>
            </article>
          ))}
        </Rail>
      </div>
    </section>
  );
}

/** Seven services as a bento of rounded tiles. Layout: 2 large, then 2 + 3 smaller. */
export function ServiceBento({ exclude }: { exclude?: string }) {
  const list = SERVICES.filter((s) => s.slug !== exclude);
  // Seven tiles: 2 + 2 + 3 per row. Six (with one excluded): 2 + 2 + 2.
  const span = (i: number) => (list.length % 2 === 0 || i < 4 ? "md:col-span-3" : "md:col-span-2");
  return (
    <div className="grid gap-5 md:grid-cols-6">
      {list.map((s, i) => {
        const img = SERVICE_IMG[s.slug];
        const dark = i === 1 || i === 4;
        return (
          <Link key={s.slug} href={v4(`/services/${s.slug}`)} className={`tile ${dark ? "tile-dark" : ""} group flex flex-col ${span(i)}`} data-fade="">
            <div className="p-8 pb-6 text-center md:p-10 md:pb-6">
              <h3 className={i < 2 ? "t-2" : "t-3"}>{s.name}</h3>
              <p className="sub mx-auto mt-3 max-w-[36ch]">{s.short}</p>
              <span className="more mt-4 justify-center">
                Learn more <Chevron />
              </span>
            </div>
            <div className={`relative mt-auto overflow-hidden ${i < 2 ? "h-[300px] md:h-[360px]" : "h-[220px]"}`}>
              <Image src={img.src} alt="" width={img.w} height={img.h} sizes="(min-width: 768px) 50vw, 100vw" className="cover h-full w-full object-cover" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function Audiences({ dark }: { dark?: boolean }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {AUDIENCES.map((a) => (
        <article key={a.title} className={`tile ${dark ? "!bg-[var(--dark-2)] !text-[var(--on-dark)]" : "tile-white"} p-8 md:p-10`} data-fade="">
          <h3 className="t-3">{a.title}</h3>
          <p className={`mt-4 ${dark ? "text-[var(--on-dark-2)]" : "sub"}`}>{a.body}</p>
        </article>
      ))}
    </div>
  );
}

export function Quotes({ tone = "bg" }: { tone?: "bg" | "gray" }) {
  const [lead, ...rest] = TESTIMONIALS;
  return (
    <section className={`s-${tone} sec`} aria-labelledby="q-title">
      <div className="wrap">
        <h2 id="q-title" className="t-eyebrow sub text-center" data-fade="">
          What leaders say
        </h2>
        <figure className="mx-auto mt-8 max-w-[900px] text-center" data-fade="">
          <blockquote className="t-3 !text-[clamp(24px,2.6vw,36px)] !leading-[1.22]">“{lead.short}”</blockquote>
          <figcaption className="mt-8 flex flex-col items-center gap-3">
            {lead.photo && <Image src={lead.photo} alt="" width={120} height={120} className="size-14 rounded-full object-cover" />}
            <span className="font-semibold">{lead.name}</span>
            <span className="sub t-small max-w-[48ch]">{lead.role}</span>
          </figcaption>
        </figure>
        <div className="mt-20 grid gap-5 md:grid-cols-2">
          {rest.map((t) => (
            <figure key={t.name} className={`tile ${tone === "gray" ? "tile-white" : ""} p-8 md:p-10`} data-fade="">
              <blockquote className="t-body-l">“{t.short}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                {t.photo && <Image src={t.photo} alt="" width={96} height={96} className="size-11 rounded-full object-cover" />}
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="sub t-small block">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-10 text-center" data-fade="">
          <More href="/testimonials">Read all testimonials</More>
        </p>
      </div>
    </section>
  );
}

export function Faq({ indexes, title = "Questions? Answers." }: { indexes?: number[]; title?: ReactNode }) {
  const items = indexes ? indexes.map((i) => FAQ[i]) : FAQ;
  return (
    <section className="s-bg sec" aria-labelledby="faq-title">
      <div className="wrap max-w-[820px]">
        <h2 id="faq-title" className="t-2 text-center" data-fade="">
          {title}
        </h2>
        <div className="mt-12">
          {items.map((f) => (
            <details key={f.q} className="q">
              <summary>
                {f.q}
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </summary>
              <div className="sub space-y-4 pb-7 text-[17px]">
                {f.a.map((p) => (
                  <p key={p}>{p}</p>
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
    <Link href={v4(`/insights/${post.slug}`)} className="tile tile-white group flex h-full flex-col" data-fade="">
      <div className={`relative overflow-hidden ${big ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        <Image
          loading={priority ? "eager" : undefined}
          src={coverFor(post.slug)}
          alt=""
          width={1024}
          height={576}
          sizes={big ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className="cover h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="t-small font-semibold text-[var(--ink-2)]">{post.category}</p>
        <h3 className={`mt-2 ${big ? "t-2" : "t-3 !text-[22px]"}`}>{post.title}</h3>
        <p className="t-small sub mt-auto pt-5">{formatDate(post.published)}</p>
      </div>
    </Link>
  );
}

export function LatestPosts({ exclude, count = 3 }: { exclude?: string; count?: number }) {
  const posts = POSTS.filter((p) => p.slug !== exclude).slice(0, count);
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {posts.map((p) => (
        <PostCard key={p.slug} post={p} />
      ))}
    </div>
  );
}

