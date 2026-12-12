import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CTA, SITE } from "@/content/site";
import { v2, type V2Image } from "@/content/v2";

export function ArrowUpRight({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowRight({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

/**
 * The pivot: a quarter-circle swinging on its corner. It is the site's one motif.
 * With `spin`, it rotates with scroll.
 */
export function PivotMark({ size = 88, spin, className = "" }: { size?: number; spin?: boolean; className?: string }) {
  return (
    <svg
      className={`pivot-mark ${className}`}
      style={{ ["--s" as string]: `${size}px` }}
      viewBox="0 0 100 100"
      aria-hidden="true"
      {...(spin ? { "data-spin": "" } : {})}
    >
      <path d="M0 100V0a100 100 0 0 1 100 100Z" fill="currentColor" />
      <circle cx="0" cy="100" r="7" fill="var(--night)" />
    </svg>
  );
}

/**
 * Headline made of masked lines. Each line pivots up from its left baseline on reveal.
 * Pass lines as an array; wrap a phrase in <span className="hl"> for the loud colour.
 */
export function Lines({
  as: Tag = "h2",
  lines,
  className = "",
  id,
  delay,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  lines: ReactNode[];
  className?: string;
  id?: string;
  delay?: number;
}) {
  return (
    <Tag id={id} className={className} data-lines="" {...(delay ? { "data-delay": delay } : {})}>
      {lines.map((l, i) => (
        <span className="ln" key={i}>
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`label flex items-center gap-3 ${className}`}>
      <PivotMark size={12} />
      {children}
    </p>
  );
}

export function BookBtn({ label = CTA.short }: { label?: string }) {
  return (
    <a className="btn2" href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer">
      {label}
      <span className="dot">
        <ArrowUpRight />
      </span>
    </a>
  );
}

export function Btn({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="btn2" href={v2(href)}>
      {children}
      <span className="dot">
        <ArrowRight />
      </span>
    </Link>
  );
}

export function Ghost({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  const inner = (
    <>
      {children}
      <ArrowRight size={16} />
    </>
  );
  return external ? (
    <a className="ghost" href={href} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link className="ghost" href={v2(href)}>
      {inner}
    </Link>
  );
}

/** Image that wipes up into view, with a slow parallax drift inside its frame. */
export function Frame({
  image,
  className = "",
  sizes = "100vw",
  priority,
  parallax = true,
}: {
  image: V2Image;
  className?: string;
  sizes?: string;
  priority?: boolean;
  parallax?: boolean;
}) {
  return (
    <div className={`frame ${className}`} data-wipe="">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.w}
        height={image.h}
        sizes={sizes}
        loading={priority ? "eager" : undefined}
        className={parallax ? "scale-[1.18]" : ""}
        {...(parallax ? { "data-parallax": "" } : {})}
      />
    </div>
  );
}

export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = (hidden?: boolean) => (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <span key={t} className="flex items-center gap-[0.5em]">
          {t}
          <PivotMark size={40} className="inline-block !h-[0.6em] !w-[0.6em] text-current" />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${className}`}>
      {row()}
      {row(true)}
    </div>
  );
}

/** **bold** and [[label]](url) marks from the scraped copy, with internal links kept inside /v2. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*.+?\*\*|\[\[.+?\]\]\(.+?\))/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2).trim()}</strong>;
        const link = part.match(/^\[\[(.+?)\]\]\((.+?)\)$/);
        if (link) {
          let href = link[2].replace(/^https:\/\/hrpivotworks\.com\/#leadership$/, "/insights#newsletter");
          href = href.replace(/^https:\/\/hrpivotworks\.com(?=\/)/, "");
          const external = /^https?:/.test(href);
          return external ? (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer">
              {link[1].trim()}
            </a>
          ) : (
            <Link key={i} href={v2(href)}>
              {link[1].trim()}
            </Link>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/** Inner-page opener: label, mega headline, standfirst. */
export function PageHead({
  label,
  lines,
  lead,
  children,
}: {
  label: string;
  lines: ReactNode[];
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="night relative overflow-hidden pt-40 pb-20 md:pt-52 md:pb-28">
      <div className="wrap">
        <Label className="text-[var(--on-night-2)]">{label}</Label>
        <Lines as="h1" lines={lines} className="d d-xl mt-8" />
        {(lead || children) && (
          <div className="mt-12 grid gap-10 md:grid-cols-12" data-rise="">
            {lead && <p className="lede md:col-span-7">{lead}</p>}
            {children && <div className="flex flex-wrap items-end gap-6 md:col-span-4 md:col-start-9 md:justify-end">{children}</div>}
          </div>
        )}
      </div>
      <PivotMark size={220} spin className="pointer-events-none absolute -right-16 -bottom-16 opacity-90 max-md:hidden" />
    </section>
  );
}
