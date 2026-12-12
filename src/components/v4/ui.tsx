import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CTA, SITE } from "@/content/site";
import { v4, type V4Image } from "@/content/v4";

export function Chevron({ size = 12, dir = "right" }: { size?: number; dir?: "right" | "left" | "down" }) {
  const rot = dir === "left" ? 180 : dir === "down" ? 90 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M4.5 2.5 8 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Apple-style "Learn more >" text link. */
export function More({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  const inner = (
    <>
      {children}
      <Chevron />
    </>
  );
  return external ? (
    <a className="more" href={href} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link className="more" href={v4(href)}>
      {inner}
    </Link>
  );
}

export function BookPill({ label = CTA.short, small, ghost }: { label?: string; small?: boolean; ghost?: boolean }) {
  return (
    <a className={`pill ${small ? "pill-sm" : ""} ${ghost ? "pill-ghost" : ""}`} href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}

export function BookMore({ label = CTA.short }: { label?: string }) {
  return (
    <More href={SITE.calendly} external>
      {label}
    </More>
  );
}

/** Rounded image. With `zoom`, the image settles from 1.12 to 1 as it scrolls through view. */
export function Pic({
  image,
  className = "",
  sizes = "100vw",
  priority,
  zoom,
  rounded = true,
}: {
  image: V4Image;
  className?: string;
  sizes?: string;
  priority?: boolean;
  zoom?: boolean;
  rounded?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${rounded ? "rounded-r" : ""} ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.w}
        height={image.h}
        sizes={sizes}
        loading={priority ? "eager" : undefined}
        className="h-full w-full object-cover"
        {...(zoom ? { "data-zoom": "" } : {})}
      />
    </div>
  );
}

/** Sticky page-level bar under the global nav: page title, a few anchors, one action. */
/** Inner-page opener: centered eyebrow, headline, lead and actions. */
export function PageIntro({
  eyebrow,
  title,
  lead,
  children,
  tone = "bg",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  tone?: "bg" | "gray" | "dark";
}) {
  return (
    <section className={`s-${tone} pt-20 pb-16 text-center md:pt-28 md:pb-24`}>
      <div className="wrap">
        <p className="t-eyebrow sub" data-hero="">
          {eyebrow}
        </p>
        <h1 className="t-1 mx-auto mt-3 max-w-[16ch]" data-hero="">
          {title}
        </h1>
        {lead && (
          <p className="t-lead sub mx-auto mt-6 max-w-[38ch]" data-hero="">
            {lead}
          </p>
        )}
        {children && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4" data-hero="">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

/** **bold** and [[label]](url) marks from the scraped copy, with internal links kept inside /v4. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*.+?\*\*|\[\[.+?\]\]\(.+?\))/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2).trim()}</strong>;
        const link = part.match(/^\[\[(.+?)\]\]\((.+?)\)$/);
        if (link) {
          let href = link[2].replace(/^https:\/\/hrpivotworks\.com\/#leadership$/, "/insights");
          href = href.replace(/^https:\/\/hrpivotworks\.com(?=\/)/, "");
          return /^https?:/.test(href) ? (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer">
              {link[1].trim()}
            </a>
          ) : (
            <Link key={i} href={v4(href)}>
              {link[1].trim()}
            </Link>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
