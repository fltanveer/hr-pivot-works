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
 * v4 motion, in the calm Apple register: power2/power3 eases, no bounce, nothing loops.
 *
 *   [data-hero]      opener settles in on load (fade + 0.96 → 1 scale), staggered
 *   [data-fade]      fades up 40px as it enters
 *   [data-zoom]      image settles from 1.12 to 1 while it crosses the viewport (scrub)
 *   [data-pinzoom]   section pins; the full-bleed image shrinks into a rounded card (scrub, desktop)
 *   [data-story]     scrollytelling: each [data-lit] line lights up in turn,
 *                    [data-story-img] grows from 0.86 to 1 (scrub)
 *
 * Reduced motion: nothing runs; CSS shows everything.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    window.clearTimeout(window.__motionFailsafe);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // GSAP writes inline styles, so wait until React has finished hydrating the page.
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
    gsap.to("[data-hero]", { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out", stagger: 0.12, delay: 0.05 });

    gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>("[data-zoom]").forEach((el) => {
      gsap.fromTo(
        el,
        { scale: 1.12 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "center center", scrub: true } },
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-story]").forEach((sec) => {
      sec.querySelectorAll<HTMLElement>("[data-lit]").forEach((line) => {
        gsap.fromTo(
          line,
          { opacity: 0.18 },
          { opacity: 1, ease: "none", scrollTrigger: { trigger: line, start: "top 78%", end: "top 48%", scrub: true } },
        );
      });
      const img = sec.querySelector<HTMLElement>("[data-story-img]");
      if (img)
        gsap.fromTo(
          img,
          { scale: 0.86, opacity: 0.4 },
          { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: sec, start: "top 80%", end: "center center", scrub: true } },
        );
    });

    const mm = gsap.matchMedia();
    mm.add("(min-width: 834px)", () => {
      gsap.utils.toArray<HTMLElement>("[data-pinzoom]").forEach((sec) => {
        const frame = sec.querySelector<HTMLElement>("[data-pinzoom-frame]");
        const img = frame?.querySelector("img");
        if (!frame || !img) return;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: sec, start: "top top", end: "+=90%", pin: true, scrub: 0.5 },
        });
        tl.fromTo(frame, { clipPath: "inset(0% 0% 0% 0% round 0px)" }, { clipPath: "inset(9% 11% 9% 11% round 28px)", ease: "power2.inOut" }, 0).fromTo(
          img,
          { scale: 1.15 },
          { scale: 1, ease: "power2.inOut" },
          0,
        );
      });
    });
  });
}
