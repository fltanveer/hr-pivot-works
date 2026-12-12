import Link from "next/link";
import { FOOTER_NAV, SITE } from "@/content/site";
import { CurrentYear } from "./CurrentYear";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="on-dark bg-navy-900 text-navy-200">
      <div className="container-site grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link href="/" aria-label="HR Pivot Works, home" className="inline-block">
            <Logo variant="compact" tone="white" height={30} />
          </Link>
          <p className="mt-5 max-w-[38ch] text-navy-200">{SITE.descriptor} for founders, CEOs, business owners and boards.</p>
          <address className="mt-6 space-y-1 text-sm not-italic text-navy-300">
            <p>
              {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
            </p>
            <p>
              <a href={`mailto:${SITE.email}`} className="text-white underline underline-offset-4">
                {SITE.email}
              </a>
            </p>
          </address>
          <ul className="mt-6 flex gap-3">
            <li>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white transition-colors duration-150 hover:border-white"
              >
                <span className="sr-only">Prue Sinclair on LinkedIn (opens in a new tab)</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.6h.06c.53-1 1.84-1.9 3.74-1.9 4 0 4.9 2.5 4.9 6v5.3h-4v-4.7c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7v4.8h-4v-11Z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                href={SITE.x}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white transition-colors duration-150 hover:border-white"
              >
                <span className="sr-only">Prue Sinclair on X (opens in a new tab)</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M18.2 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6l-5.2-6.6-6 6.6H1.7l7.7-8.8L1.2 2.5H8l4.7 6.1 5.5-6.1Zm-1.2 17h1.8L7 4.4H5.1L17 19.5Z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
          {FOOTER_NAV.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-semibold text-white">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-navy-200 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-navy-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© <CurrentYear /> HR Pivot Works. All rights reserved.</p>
          <p>{SITE.legalName}</p>
        </div>
      </div>
    </footer>
  );
}
