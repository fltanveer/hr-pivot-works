"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Chevron } from "./ui";

/** Horizontal snap carousel with Apple-style previous/next buttons. Swipe and keyboard scroll still work. */
export function Rail({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const frame = requestAnimationFrame(measure);
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div>
      <div ref={ref} className="rail" role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="wrap mt-6 flex justify-end gap-3">
        <button type="button" className="rail-btn" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous">
          <Chevron size={14} dir="left" />
        </button>
        <button type="button" className="rail-btn" onClick={() => go(1)} disabled={edge.end} aria-label="Next">
          <Chevron size={14} />
        </button>
      </div>
    </div>
  );
}
