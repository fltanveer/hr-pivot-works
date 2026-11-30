"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Back to top. Appears once the visitor is more than a screen down the page.
 * Uses an IntersectionObserver on a marker instead of a scroll listener.
 * Scrolls smoothly unless reduced motion is requested, then moves keyboard
 * focus to the top as well, so the next Tab starts from the skip link.
 */
export function BackToTop() {
  const marker = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = marker.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.querySelector<HTMLElement>("#top-anchor")?.focus({ preventScroll: true });
  };

  return (
    <>
      {/* Marker covering the first screen and a bit: while it is in view, the button stays hidden. */}
      <div ref={marker} aria-hidden className="pointer-events-none absolute left-0 top-0 h-[120vh] w-px" />
      <span id="top-anchor" tabIndex={-1} className="absolute left-0 top-0" />
      <button
        type="button"
        onClick={toTop}
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        className={`back-to-top fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-navy-900 md:bottom-8 md:right-8 ${
          visible ? "is-visible" : ""
        }`}
      >
        <span className="sr-only">Back to top</span>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden focusable="false">
          <path d="M9 14.5v-11M4.5 8L9 3.5 13.5 8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </>
  );
}
