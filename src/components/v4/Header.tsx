"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/site/Logo";
import { NAV, SITE } from "@/content/site";
import { v4 } from "@/content/v4";

/** The only nav bar: light, frosted, pinned to the top on every page, with the v1 colour logo. */
export function Header() {
  const pathname = usePathname();
  // The sheet remembers the page it was opened on, so navigating anywhere closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="gnav">
        <div className="gnav-inner">
          <Link href="/v4" aria-label={`${SITE.name}, home`} className="flex h-11 items-center">
            <Logo variant="compact" height={24} priority />
          </Link>
          <nav aria-label="Main" className="gnav-links">
            {NAV.map((l) => {
              const href = v4(l.href);
              return (
                <Link key={l.href} href={href} aria-current={pathname.startsWith(href) ? "page" : undefined}>
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <a href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer" className="gnav-book">
            Book a conversation
          </a>
          <button
            type="button"
            className="gnav-toggle"
            aria-expanded={open}
            aria-controls="v4-sheet"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            <span aria-hidden="true" />
          </button>
        </div>
      </header>
      {/* Outside the header: its backdrop-filter would otherwise trap this fixed sheet. */}
      <div id="v4-sheet" className="gnav-sheet" data-open={open} aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile">
          {[{ href: "/", label: "Home" }, ...NAV].map((l, i) => (
            <Link key={l.href} href={v4(l.href)} className="big" style={{ ["--i" as string]: i }} aria-current={pathname === v4(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-10 space-y-3 text-sm text-[var(--ink-2)]">
          <a href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer" className="block font-medium text-[var(--accent)]">
            Book a conversation
          </a>
          <a href={`mailto:${SITE.email}`} className="block">
            {SITE.email}
          </a>
          <Link href="/" className="block">
            View the classic design
          </Link>
        </div>
      </div>
    </>
  );
}
