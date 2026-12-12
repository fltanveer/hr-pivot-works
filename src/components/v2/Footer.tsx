import Image from "next/image";
import Link from "next/link";
import { CurrentYear } from "@/components/site/CurrentYear";
import { CTA, FOOTER_NAV, SITE } from "@/content/site";
import { v2 } from "@/content/v2";
import { ArrowUpRight, PivotMark } from "./ui";

export function Footer() {
  return (
    <footer className="night relative overflow-hidden">
      <div className="wrap pt-28 md:pt-40">
        <p className="label flex items-center gap-3 text-[var(--on-night-2)]">
          <PivotMark size={12} />
          {CTA.note}
        </p>
        <a
          href={SITE.calendly}
          aria-haspopup="dialog"
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 flex items-end justify-between gap-6"
          aria-label={CTA.full}
        >
          <span className="d d-mega block transition-colors duration-500 group-hover:text-[var(--signal)]" data-lines="">
            <span className="ln">
              <span>Let’s talk.</span>
            </span>
          </span>
          <span className="mb-[2vw] grid size-[clamp(64px,9vw,150px)] shrink-0 place-items-center rounded-full bg-[var(--signal)] text-[var(--signal-ink)] transition-transform duration-700 [transition-timing-function:var(--ease)] group-hover:-rotate-45">
            <ArrowUpRight size={44} />
          </span>
        </a>

        <div className="mt-24 grid gap-12 border-t border-[var(--line-night)] pt-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Image src="/brand/logo-primary-white.png" alt={SITE.name} width={1144} height={607} className="h-auto w-40" />
            <p className="mt-6 max-w-[34ch] text-[var(--on-night-2)]">{SITE.descriptor}. {SITE.areas.join(" and ")}.</p>
          </div>
          {FOOTER_NAV.map((col) => (
            <nav key={col.title} aria-label={col.title} className="md:col-span-2">
              <p className="label text-[var(--on-night-2)]">{col.title}</p>
              <ul className="mt-5 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={v2(l.href)} className="hover:text-[var(--signal)]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="md:col-span-2">
            <p className="label text-[var(--on-night-2)]">Contact</p>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-[var(--signal)]">
                  Email Prue
                </a>
              </li>
              <li>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--signal)]">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={SITE.x} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--signal)]">
                  X
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line-night)] py-8 text-sm text-[var(--on-night-2)]">
          <p>
            © <CurrentYear /> {SITE.legalName}
          </p>
          <p>
            {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
          </p>
          <Link href="/" className="ghost">
            View the classic design
          </Link>
        </div>
      </div>
    </footer>
  );
}
