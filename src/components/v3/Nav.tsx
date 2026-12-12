"use client";

import Link from "next/link";
import { Logo } from "@/components/site/Logo";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/content/site";
import { v3 } from "@/content/v3";
import { Arrow, ArrowRight } from "./ui";

/** Floating glass pill. Always on screen; links inline from 1024px, a sheet below that. */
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

  const links = NAV.map((l) => ({ ...l, href: v3(l.href) }));

  return (
    <>
      <header className="nav">
        <Link href="/v3" aria-label={`${SITE.name}, home`} className="shrink-0">
          <Logo variant="compact" tone="white" height={22} priority />
        </Link>
        <nav aria-label="Primary" className="nav-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <a className="btn" href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer">
          Book a conversation
          <Arrow size={14} />
        </a>
        <button
          type="button"
          className="nav-menu"
          aria-expanded={open}
          aria-controls="v3-sheet"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <div id="v3-sheet" className="sheet" data-open={open} inert={!open}>
        <nav aria-label="Mobile">
          {[{ href: "/v3", label: "Home" }, ...links].map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
              {l.label}
              <ArrowRight size={16} />
            </Link>
          ))}
        </nav>
        <a className="btn mt-3 w-full justify-center" href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer">
          Book a conversation <Arrow size={14} />
        </a>
      </div>
    </>
  );
}
