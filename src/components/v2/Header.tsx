"use client";

import Link from "next/link";
import { Logo } from "@/components/site/Logo";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/content/site";
import { v2 } from "@/content/v2";
import { ArrowUpRight } from "./ui";

const LINKS = [{ href: "/", label: "Home" }, ...NAV];

export function Header() {
  const pathname = usePathname();
  // The menu remembers the page it was opened on, so navigating anywhere closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean | ((o: boolean) => boolean)) => {
    const value = typeof next === "function" ? next(open) : next;
    setOpenOn(value ? pathname : null);
  };

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="hdr">
        <Link href="/v2" aria-label={`${SITE.name}, home`} className="block">
          <Logo variant="compact" tone="white" height={24} priority />
        </Link>
        <nav aria-label="Primary" className="hdr-nav">
          {NAV.map((l) => {
            const href = v2(l.href);
            const current = pathname.startsWith(href);
            return (
              <Link key={l.href} href={href} aria-current={current ? "page" : undefined}>
                {l.label}
              </Link>
            );
          })}
        </nav>
        <a href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer" className="hdr-cta">
          Book a conversation <ArrowUpRight size={14} />
        </a>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="v2-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="bars" aria-hidden="true" />
        </button>
      </header>

      <div id="v2-menu" className="overlay" data-open={open} aria-hidden={!open} inert={!open}>
        <div className="wrap grid min-h-full gap-12 pt-32 pb-12 lg:grid-cols-12">
          <nav aria-label="Main" className="lg:col-span-8">
            <ul>
              {LINKS.map((l, i) => {
                const href = v2(l.href);
                const current = pathname === href || (l.href !== "/" && pathname.startsWith(href));
                return (
                  <li key={l.href} className="nav-item" style={{ ["--i" as string]: i }}>
                    <Link href={href} className="nav-link" aria-current={current ? "page" : undefined}>
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex flex-col justify-end gap-8 text-[var(--on-night-2)] lg:col-span-4">
            <div>
              <p className="label text-[var(--signal)]">Talk to Prue</p>
              <a href={`mailto:${SITE.email}`} className="mt-3 block text-2xl text-[var(--on-night)]">
                {SITE.email}
              </a>
              <p className="mt-2">{SITE.areas.join(" · ")}</p>
            </div>
            <div className="flex flex-wrap gap-6">
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="ghost">
                LinkedIn <ArrowUpRight size={14} />
              </a>
              <a href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer" className="ghost">
                Book a conversation <ArrowUpRight size={14} />
              </a>
              <Link href="/" className="ghost">
                Classic design <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
