"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { afterHydration } from "@/lib/after-hydration";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __motionFailsafe?: number;
  }
}

/**
 * v5 motion, calm and editorial.
 *   [data-rise]      content rises 24px and fades in, batched
 *   [data-pop]       pinned proof pills pop from 0.9 scale after their photo
 *   [data-bleed]     edge-bleed words slide sideways with scroll (scrub)
 *   [data-parallax]  photos drift inside their rounded frames (scrub)
 * Reduced motion: nothing runs; CSS shows everything.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    window.clearTimeout(window.__motionFailsafe);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: gsap.Context | undefined;
    let t = 0;
    const cancel = afterHydration(() => {
      ctx = build();
      t = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    });
    return () => {
      cancel();
      window.clearTimeout(t);
      ctx?.kill();
    };
  }, [pathname]);

  return null;
}

function build() {
  return gsap.context(() => {
    ScrollTrigger.batch("[data-rise]", {
      start: "top 92%",
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.07 }),
    });

    ScrollTrigger.batch("[data-pop]", {
      start: "top 92%",
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out", stagger: 0.09, delay: 0.35 }),
    });

    gsap.utils.toArray<HTMLElement>("[data-bleed]").forEach((el) => {
      const dir = el.dataset.bleed === "left" ? -1 : 1;
      gsap.fromTo(
        el,
        { xPercent: dir > 0 ? 0 : 6 },
        { xPercent: dir > 0 ? 6 : 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: -4 },
        { yPercent: 4, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });
  });
}
