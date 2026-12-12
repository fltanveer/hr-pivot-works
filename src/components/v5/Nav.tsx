"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/site/Logo";
import { CTA, NAV, SITE } from "@/content/site";
import { v5 } from "@/content/v5";
import { Arrow, ArrowRight } from "./ui";

/** Floating white pill, always visible: v1 colour logo, links, one navy action. */
export function Nav() {
  const pathname = usePathname();
  // The sheet remembers the page it was opened on, so any navigation closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const links = NAV.map((l) => ({ ...l, href: v5(l.href) }));

  return (
    <>
      <header className="nav">
        <Link href="/v5" aria-label={`${SITE.name}, home`} className="shrink-0">
          <Logo variant="compact" height={26} priority />
        </Link>
        <nav aria-label="Primary" className="nav-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <a className="btn" href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer">
          {CTA.short}
          <span className="arr">
            <Arrow size={14} />
          </span>
        </a>
        <button type="button" className="nav-menu" aria-expanded={open} aria-controls="v5-sheet" onClick={() => setOpenOn(open ? null : pathname)}>
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <div id="v5-sheet" className="sheet" data-open={open} inert={!open}>
        <nav aria-label="Mobile">
          {[{ href: "/v5", label: "Home" }, ...links].map((l) => (
            <Link key={l.href} href={l.href} className="row" aria-current={pathname === l.href ? "page" : undefined}>
              {l.label}
              <ArrowRight />
            </Link>
          ))}
        </nav>
        <a className="btn mt-3 w-full justify-between" href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer">
          {CTA.short}
          <span className="arr">
            <Arrow size={14} />
          </span>
        </a>
      </div>
    </>
  );
}
