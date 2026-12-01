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
 * v3 motion: light, not movement.
 *   [data-blur]   headline words go from blur(8px) and transparent to sharp, left to right
 *   [data-up]     supporting copy and cards rise 16px and fade in
 *   [data-zoom]   hero window eases from 1.08 to 1 as it scrolls up
 * Idle bobbing and bloom breathing are CSS. Reduced motion: nothing runs here.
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

const visible = (el: Element) => el.getBoundingClientRect().top < window.innerHeight;

function build() {
  return gsap.context(() => {
    gsap.utils.toArray<HTMLElement>("[data-blur]").forEach((el) => {
      const now = visible(el);
      gsap.to(el.querySelectorAll(".w"), {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.045,
        delay: now ? 0.1 : 0,
        scrollTrigger: now ? undefined : { trigger: el, start: "top 85%", once: true },
      });
    });

    const ups = gsap.utils.toArray<HTMLElement>("[data-up]");
    ScrollTrigger.batch(ups, {
      start: "top 90%",
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 0.15 }),
    });

    gsap.utils.toArray<HTMLElement>("[data-zoom]").forEach((el) => {
      gsap.fromTo(el, { scale: 1.08 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: true } });
    });
  });
}
