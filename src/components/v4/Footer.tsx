import Link from "next/link";
import { CurrentYear } from "@/components/site/CurrentYear";
import { CTA, FOOTER_NAV, SITE } from "@/content/site";
import { v4 } from "@/content/v4";
import { BookPill } from "./ui";

export function Footer() {
  return (
    <footer>
      <section className="s-bg sec text-center" aria-labelledby="cta-title">
        <div className="wrap">
          <h2 id="cta-title" className="t-1" data-fade="">
            Start with a conversation.
          </h2>
          <p className="t-lead sub mx-auto mt-5 max-w-[30ch]" data-fade="">
            {CTA.note}
          </p>
          <div className="mt-8" data-fade="">
            <BookPill label={CTA.full} />
          </div>
        </div>
      </section>
      <div className="s-gray text-[12px] leading-[1.33] text-[#6e6e73]">
        <div className="wrap py-10">
          <p className="border-b border-[var(--line)] pb-4">
            {SITE.descriptor}. Serving founders, CEOs and boards from {SITE.areas.join(" and ")}. The first conversation is complimentary and
            confidential.
          </p>
          <div className="grid gap-8 py-6 sm:grid-cols-2 md:grid-cols-4">
            {FOOTER_NAV.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="font-semibold text-[var(--ink)]">{col.title}</p>
                <ul className="mt-2.5 space-y-2">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={v4(l.href)} className="hover:text-[var(--ink)] hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <nav aria-label="Contact">
              <p className="font-semibold text-[var(--ink)]">Contact</p>
              <ul className="mt-2.5 space-y-2">
                <li>
                  <a href={`mailto:${SITE.email}`} className="hover:text-[var(--ink)] hover:underline">
                    {SITE.email}
                  </a>
                </li>
                <li>
                  <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)] hover:underline">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={SITE.x} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)] hover:underline">
                    X
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
            <p>Copyright © <CurrentYear /> {SITE.legalName}. All rights reserved.</p>
            <p>
              {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
            </p>
            <Link href="/" className="text-[var(--ink)] hover:underline">
              View the classic design
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
