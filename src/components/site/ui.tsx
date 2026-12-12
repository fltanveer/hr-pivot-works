import Link from "next/link";
import type { ReactNode } from "react";
import { HeroWave } from "@/components/sections/HeroWave";
import { CTA, SITE } from "@/content/site";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`arrow shrink-0 ${className}`} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden focusable="false">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg className={`shrink-0 ${className}`} width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden focusable="false">
      <path d="M4 9.5l3.2 3.2L14 5.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The one primary action on the site: book the complimentary conversation. */
export function BookButton({
  label = CTA.full,
  variant = "primary",
  className = "",
}: {
  label?: string;
  variant?: "primary" | "light";
  className?: string;
}) {
  return (
    <a href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer" className={`btn btn-${variant} ${className}`}>
      {label}
      <Arrow />
      <span className="sr-only"> (opens the booking calendar)</span>
    </a>
  );
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`link-arrow ${className}`}>
      {children}
      <Arrow />
    </Link>
  );
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Breadcrumbs({ trail }: { trail: { name: string; path?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-navy-700">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link href="/" className="underline-offset-4 hover:underline">
            Home
          </Link>
        </li>
        {trail.map((t) => (
          <li key={t.name} className="flex items-center gap-2">
            <span aria-hidden className="text-navy-300">
              /
            </span>
            {t.path ? (
              <Link href={t.path} className="underline-offset-4 hover:underline">
                {t.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-navy-900">
                {t.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Inline copy with the two light marks the scraped content carries:
 * **bold** and [[label]](url).
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*.+?\*\*|\[\[.+?\]\]\(.+?\))/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2).trim()}</strong>;
        const link = part.match(/^\[\[(.+?)\]\]\((.+?)\)$/);
        if (link) {
          const href = link[2].replace(/^https:\/\/hrpivotworks\.com\/#leadership$/, "/insights#newsletter");
          const external = /^https?:/.test(href);
          return (
            <a key={i} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {link[1].trim()}
            </a>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/** Page header for inner pages: breadcrumb, eyebrow, H1, standfirst, optional figure. */
export function PageHero({
  trail,
  eyebrow,
  title,
  lead,
  children,
  figure,
}: {
  trail: { name: string; path?: string }[];
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  figure?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line-soft" style={{ background: "var(--gradient-mist-wash)" }}>
      <HeroWave />
      <div className="container-site relative z-10 grid items-center gap-10 pb-16 pt-10 lg:grid-cols-12 lg:pb-20 lg:pt-14">
        <div className={figure ? "lg:col-span-7" : "lg:col-span-9"}>
          <Breadcrumbs trail={trail} />
          {eyebrow && (
            <p className="eyebrow mt-10 text-teal-700" data-reveal>
              {eyebrow}
            </p>
          )}
          <h1 className={`display text-5xl md:text-6xl ${eyebrow ? "mt-4" : "mt-10"}`} data-reveal>
            {title}
          </h1>
          {lead && (
            <p className="mt-6 max-w-[58ch] text-lg text-navy-700 md:text-xl" data-reveal>
              {lead}
            </p>
          )}
          {children && (
            <div className="mt-8" data-reveal>
              {children}
            </div>
          )}
        </div>
        {figure && <div className="mx-auto w-full max-w-[560px] lg:col-span-5">{figure}</div>}
      </div>
    </section>
  );
}

/** Large statement whose words settle from muted to full ink as the section scrolls past. */
export function Words({ text, emphasis, className = "" }: { text: string; emphasis?: string; className?: string }) {
  const render = (t: string, em: boolean, offset: number) =>
    t.split(" ").map((w, i) => (
      <span key={offset + i} className={`w ${em ? "serif-em" : ""}`}>
        {w}{" "}
      </span>
    ));
  return (
    <p className={className} data-words>
      {render(text, false, 0)}
      {emphasis && render(emphasis, true, 1000)}
    </p>
  );
}
