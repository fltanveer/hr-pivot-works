import Image from "next/image";
import Link from "next/link";
import { CurrentYear } from "@/components/site/CurrentYear";
import { FOOTER_NAV, SITE } from "@/content/site";
import { v3 } from "@/content/v3";

export function Footer() {
  return (
    <footer className="relative overflow-clip border-t border-[var(--line)] pt-20">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Image src="/brand/logo-compact-white.png" alt={SITE.name} width={1484} height={190} className="h-[20px] w-auto" />
          <p className="dim mt-5 max-w-[34ch] text-[14px]">
            {SITE.descriptor}. {SITE.areas.join(" and ")}.
          </p>
          <a href={`mailto:${SITE.email}`} className="link mt-5">
            {SITE.email}
          </a>
        </div>
        {FOOTER_NAV.map((col) => (
          <nav key={col.title} aria-label={col.title} className="md:col-span-2">
            <p className="mono">{col.title}</p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={v3(l.href)} className="dim transition-colors hover:text-[var(--text)]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="md:col-span-2">
          <p className="mono">Elsewhere</p>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            <li>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="dim hover:text-[var(--text)]">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={SITE.x} target="_blank" rel="noopener noreferrer" className="dim hover:text-[var(--text)]">
                X
              </a>
            </li>
            <li>
              <Link href="/" className="dim hover:text-[var(--text)]">
                Classic design
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap mt-16 flex flex-wrap justify-between gap-3 border-t border-[var(--line)] py-6 text-[13px]">
        <p className="mute">© <CurrentYear /> {SITE.legalName}</p>
        <p className="mute">
          {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
        </p>
      </div>
      <p
        aria-hidden="true"
        className="pointer-events-none select-none text-center text-[17.5vw] leading-[0.8] font-medium tracking-[-0.06em] whitespace-nowrap text-[rgb(255_255_255/0.04)]"
      >
        Pivot Works
      </p>
    </footer>
  );
}
