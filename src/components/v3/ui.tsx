import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { CTA, SITE } from "@/content/site";
import { v3, type V3Image } from "@/content/v3";

export function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M8.5 7H17v8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Splits text into words so the headline can blur in word by word. */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i, a) => (
        <Fragment key={i}>
          <span className="w">{w}</span>
          {i < a.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </>
  );
}

/**
 * Tonal two-line headline: line 1 dim sets the context, line 2 lands the promise.
 * Words blur in from left to right when it enters the viewport.
 */
export function Tonal({
  as: Tag = "h2",
  l1,
  l2,
  className = "disp",
  id,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  l1: string;
  l2?: string;
  className?: string;
  id?: string;
}) {
  return (
    <Tag id={id} className={`tonal ${className}`} data-blur="">
      <span className="l1">
        <Words text={l1} />
      </span>
      {l2 && (
        <>
          <br />
          <span className="l2">
            <Words text={l2} />
          </span>
        </>
      )}
    </Tag>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mono ${className}`}>{children}</p>;
}

export function BookBtn({ label = CTA.short }: { label?: string }) {
  return (
    <a className="btn" href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer">
      {label}
      <Arrow />
    </a>
  );
}

export function Ghost({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="btn-ghost" href={v3(href)}>
      {children}
      <ArrowRight />
    </Link>
  );
}

export function More({ href, children = "Learn more" }: { href: string; children?: ReactNode }) {
  return (
    <Link className="link" href={v3(href)}>
      {children}
      <ArrowRight size={14} />
    </Link>
  );
}

export function Pic({
  image,
  className = "",
  sizes = "100vw",
  priority,
}: {
  image: V3Image;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`pic ${className}`}>
      <Image src={image.src} alt={image.alt} width={image.w} height={image.h} sizes={sizes} loading={priority ? "eager" : undefined} />
    </div>
  );
}

export function Bloom({ className = "", size = 800, alt }: { className?: string; size?: number; alt?: boolean }) {
  return <div aria-hidden="true" className={`bloom ${alt ? "b2" : ""} ${className}`} style={{ width: size, height: size }} />;
}

/** Inner-page opener: dark, one bloom, eyebrow, tonal headline, subline, actions. */
export function PageHead({
  eyebrow,
  l1,
  l2,
  lead,
  children,
}: {
  eyebrow: string;
  l1: string;
  l2: string;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="spot grain relative overflow-clip pt-44 pb-24 md:pt-52 md:pb-28">
      <Bloom className="-top-80 -right-40" size={760} />
      <div className="wrap relative">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Tonal as="h1" l1={l1} l2={l2} className="disp-xl mt-6 max-w-[16ch]" />
        {(lead || children) && (
          <div className="mt-10 flex flex-wrap items-end justify-between gap-8" data-up="">
            {lead && <p className="body-lg dim max-w-[52ch]">{lead}</p>}
            {children && <div className="flex flex-wrap gap-3">{children}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
