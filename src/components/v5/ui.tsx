import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CTA, SITE } from "@/content/site";
import { v5, type V5Image } from "@/content/v5";

export function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M8.5 7H17v8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BookBtn({ label = CTA.short }: { label?: string }) {
  return (
    <a className="btn" href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer">
      {label}
      <span className="arr">
        <Arrow />
      </span>
    </a>
  );
}

export function Btn2({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="btn-2" href={v5(href)}>
      {children}
      <ArrowRight />
    </Link>
  );
}

export function More({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="link" href={v5(href)}>
      {children}
      <ArrowRight />
    </Link>
  );
}

/** Two-tone proof headline: the claim in ink, the proof or payoff in brand teal. */
export function ProofHead({
  as: Tag = "h2",
  claim,
  proof,
  className = "d-l",
  id,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  claim: ReactNode;
  proof?: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <Tag id={id} className={className} data-rise="">
      {claim}
      {proof && (
        <>
          <br />
          <span className="proof">{proof}</span>
        </>
      )}
    </Tag>
  );
}

export function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`chip ${className}`}>{children}</span>;
}

export interface PinSpec {
  label: string;
  mark: string;
  color: string;
  style: CSSProperties;
}

/** Rounded photo with proof pills pinned to its edges. */
export function Photo({
  image,
  className = "",
  sizes = "100vw",
  priority,
  pins = [],
}: {
  image: V5Image;
  className?: string;
  sizes?: string;
  priority?: boolean;
  pins?: PinSpec[];
}) {
  return (
    <div className={`relative ${className}`}>
      <div className="photo size-full" data-rise="">
        <Image src={image.src} alt={image.alt} width={image.w} height={image.h} sizes={sizes} loading={priority ? "eager" : undefined} quality={priority ? 85 : undefined} data-parallax="" className="scale-[1.08]" />
      </div>
      {pins.map((p) => (
        <span key={p.label} className="pin" style={{ background: p.color, ...p.style }} data-pop="">
          <span className="ic">{p.mark}</span>
          {p.label}
        </span>
      ))}
    </div>
  );
}

/** Section opener: outlined eyebrow chip, two-tone headline, optional support and action. */
export function SectionHead({
  eyebrow,
  claim,
  proof,
  lead,
  action,
  id,
  center,
}: {
  eyebrow: string;
  claim: ReactNode;
  proof?: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  id?: string;
  center?: boolean;
}) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-8 ${center ? "flex-col !items-center text-center" : ""}`}>
      <div className={center ? "flex flex-col items-center" : ""}>
        <Chip>{eyebrow}</Chip>
        <ProofHead id={id} claim={claim} proof={proof} className="d-l mt-6 max-w-[18ch]" />
        {lead && (
          <p className={`body-l muted mt-6 ${center ? "mx-auto" : ""}`} data-rise="">
            {lead}
          </p>
        )}
      </div>
      {action && <div data-rise="">{action}</div>}
    </div>
  );
}

/** Inner-page opener on the canvas: chip, big two-tone headline, support line, one photo with pinned proof. */
export function PageHero({
  eyebrow,
  claim,
  proof,
  lead,
  image,
  pins,
  children,
}: {
  eyebrow: string;
  claim: ReactNode;
  proof?: ReactNode;
  lead?: ReactNode;
  image?: V5Image;
  pins?: PinSpec[];
  children?: ReactNode;
}) {
  return (
    <section className="pt-40 pb-20 md:pt-48 md:pb-28">
      <div className={`wrap grid items-end gap-12 ${image ? "lg:grid-cols-12" : ""}`}>
        <div className={image ? "lg:col-span-7" : ""}>
          <Chip>{eyebrow}</Chip>
          <ProofHead as="h1" claim={claim} proof={proof} className="d-xl mt-6 max-w-[14ch]" />
          {lead && (
            <p className="body-l muted mt-8" data-rise="">
              {lead}
            </p>
          )}
          {children && (
            <div className="mt-10 flex flex-wrap gap-3" data-rise="">
              {children}
            </div>
          )}
        </div>
        {image && <Photo image={image} pins={pins} priority className="aspect-[4/5] lg:col-span-5" sizes="(min-width: 1024px) 40vw, 100vw" />}
      </div>
    </section>
  );
}
