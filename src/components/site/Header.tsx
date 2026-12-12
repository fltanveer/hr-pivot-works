"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CTA, NAV, SITE } from "@/content/site";
import { Logo } from "./Logo";
import { Arrow } from "./ui";

const isCurrent = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

/**
 * Desktop navigation in a capsule. One soft highlight sits behind the current
 * page, slides to whichever link is hovered or focused, then returns.
 * Purpose: feedback and orientation. 280ms, strong ease-out, mouse and keyboard only.
 */
function DesktopNav({ pathname }: { pathname: string }) {
  const list = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const [animate, setAnimate] = useState(false);

  const moveTo = useCallback((el: HTMLElement | null) => {
    setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
  }, []);

  const rest = useCallback(() => {
    moveTo(list.current?.querySelector<HTMLElement>('[aria-current="page"]') ?? null);
  }, [moveTo]);

  // Place the highlight on the current page before paint, without animating in.
  useLayoutEffect(() => {
    rest();
  }, [pathname, rest]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setAnimate(true));
    // Fonts and viewport changes move the links, so re-measure.
    const observer = new ResizeObserver(rest);
    if (list.current) observer.observe(list.current);
    document.fonts?.ready.then(rest);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [rest]);

  return (
    <nav aria-label="Main" className="hidden min-[1180px]:block">
      <ul ref={list} className="nav-capsule relative flex items-center" onMouseLeave={rest}>
        <li aria-hidden className="pointer-events-none absolute inset-y-1 left-0" style={{ width: 0 }}>
          <span
            className={`nav-pill ${animate ? "is-ready" : ""}`}
            style={{ transform: `translateX(${pill?.x ?? 0}px)`, width: pill?.w ?? 0, opacity: pill ? 1 : 0 }}
          />
        </li>
        {NAV.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="nav-link"
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              onMouseEnter={(e) => moveTo(e.currentTarget)}
              onFocus={(e) => moveTo(e.currentTarget)}
              onBlur={rest}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Background appears once the page has scrolled. IntersectionObserver, no scroll listener.
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  
  return (
    <>
      <div ref={sentinel} aria-hidden className="absolute top-0 h-6 w-px" />
      <header
        className={`site-header sticky top-0 z-40 border-b ${
          scrolled || open ? "is-scrolled border-line bg-white/85 backdrop-blur-lg" : "border-transparent bg-white"
        }`}
      >
        <div className="site-header-row container-site flex items-center justify-between gap-6">
          <Link href="/" aria-label="HR Pivot Works, home" className="shrink-0" onClick={() => setOpen(false)}>
            <Logo variant="compact" height={30} priority />
          </Link>

          <DesktopNav pathname={pathname} />

          <div className="flex items-center gap-2">
            <a href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm nav-cta hidden sm:inline-flex">
              {CTA.short}
              <Arrow />
              <span className="sr-only"> (opens the booking calendar)</span>
            </a>
            <button
              ref={toggle}
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-md text-navy-900 min-[1180px]:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span aria-hidden className="relative block h-3.5 w-6">
                <span
                  className="absolute left-0 top-0 h-[1.5px] w-6 bg-current transition-transform duration-300 ease-(--ease-out)"
                  style={{ transform: open ? "translateY(6px) rotate(45deg)" : "none" }}
                />
                <span
                  className="absolute bottom-0 left-0 h-[1.5px] w-6 bg-current transition-transform duration-300 ease-(--ease-out)"
                  style={{ transform: open ? "translateY(-6.5px) rotate(-45deg)" : "none" }}
                />
              </span>
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          hidden={!open}
          className="absolute inset-x-0 top-full h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-line bg-white min-[1180px]:hidden"
        >
          <nav aria-label="Mobile" className="container-site flex flex-col py-6">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                className="display flex items-center justify-between border-b border-line-soft py-4 text-3xl text-navy-900 aria-[current=page]:text-teal-600"
              >
                {item.label}
                <Arrow />
              </Link>
            ))}
            <a href={SITE.calendly} aria-haspopup="dialog" target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
              {CTA.full}
            </a>
            <p className="mt-3 text-center text-sm text-navy-600">{CTA.note}</p>
          </nav>
        </div>
      </header>
    </>
  );
}
