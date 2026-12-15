"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { NUMBERS } from "@/content/site";

type Figure = (typeof NUMBERS)[number];

const DURATION = 1800;
const STAGGER = 140;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * The numbers strip under the hero. Each figure counts up once when the strip comes into view.
 * The server renders the final values, so
 * without JavaScript, or with reduced motion, the strip simply shows them.
 */
export function NumbersStrip({ figures }: { figures: readonly Figure[] }) {
  const root = useRef<HTMLDListElement>(null);

  // Before the strip is revealed, rewind every figure to zero (runs during hydration, before paint).
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.querySelectorAll<HTMLElement>("[data-stat]").forEach((cell) => {
      const num = cell.querySelector<HTMLElement>("[data-num]");
      if (num) num.textContent = "0";
    });
    el.dataset.counting = "ready";
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || el.dataset.counting !== "ready") return;
    let frame = 0;
    const run = () => {
      const cells = Array.from(el.querySelectorAll<HTMLElement>("[data-stat]"));
      const start = performance.now();
      const tick = (now: number) => {
        let running = false;
        cells.forEach((cell, i) => {
          const t = Math.min(Math.max((now - start - i * STAGGER) / DURATION, 0), 1);
          if (t < 1) running = true;
          const p = easeOut(t);
          const target = Number(cell.dataset.target);
          const num = cell.querySelector<HTMLElement>("[data-num]");
          if (num) num.textContent = String(Math.round(target * p));
          if (t >= 1) cell.dataset.done = "";
        });
        if (running) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <dl ref={root} className="stats relative grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-white shadow-(--shadow-float) lg:grid-cols-4">
      {figures.map((n, i) => {
        const target = parseInt(n.value, 10);
        const suffix = n.value.slice(String(target).length);
        return (
          <div
            key={n.unit}
            data-stat=""
            data-target={target}
            className={`stat px-5 py-5 md:px-7 md:py-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <dt>
              <span className="flex flex-wrap items-baseline gap-x-2">
                <span className="display stat-value whitespace-nowrap text-4xl text-navy-900 md:text-5xl">
                  {/* Width is reserved for the final value, so the row never shifts while counting. */}
                  <span className="stat-count" style={{ minWidth: `${String(target).length}ch` }}>
                    <span data-num="" aria-hidden>
                      {target}
                    </span>
                    <span className="sr-only">{target}</span>
                  </span>
                  {suffix && <span className="stat-suffix text-teal-600">{suffix}</span>}
                </span>
                <span className="text-base font-semibold text-teal-700 md:text-xl">{n.unit}</span>
              </span>
            </dt>
            <dd className="mt-2.5 text-[15px] font-medium leading-snug text-navy-800 md:text-[17px]">{n.label}</dd>
          </div>
        );
      })}
    </dl>
  );
}
