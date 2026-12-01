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
 * v2 motion. One reveal language: the pivot (things swing up from a corner).
 *
 *   [data-lines]     masked lines rotate 6° → 0 and rise from their left baseline
 *   [data-wipe]      images wipe up (clip-path), same timing as the lines
 *   [data-rise]      supporting copy follows the lines in
 *   [data-parallax]  image drifts inside its frame while in view (scrub)
 *   [data-expand]    hero image grows from inset to full bleed (scrub)
 *   [data-spin]      pivot mark turns a quarter with scroll (scrub)
 *   [data-hscroll]   pinned horizontal track on desktop (scrub)
 *   [data-scrub-words] words brighten as they pass the reading line (scrub)
 *
 * Reduced motion: nothing runs; CSS shows everything.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    window.clearTimeout(window.__motionFailsafe);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    // GSAP writes inline styles, so wait until React has finished hydrating the page.
    let ctx: gsap.Context | undefined;
    let t = 0;
    const cancel = afterHydration(() => {
      ctx = build();
      // Images and fonts change layout after mount; re-measure once they settle.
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
    const ease = "expo.out";

    gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
      const spans = el.querySelectorAll(".ln > span");
      const delay = Number(el.dataset.delay ?? 0);
      const inHero = el.getBoundingClientRect().top < window.innerHeight;
      gsap.to(spans, {
        yPercent: 0,
        y: 0,
        rotate: 0,
        duration: 1.25,
        ease,
        stagger: 0.09,
        delay: inHero ? 0.15 + delay : delay,
        scrollTrigger: inHero ? undefined : { trigger: el, start: "top 88%", once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>("[data-wipe]").forEach((el) => {
      const inView = el.getBoundingClientRect().top < window.innerHeight;
      gsap.to(el, {
        clipPath: "inset(0% 0 0 0)",
        duration: 1.4,
        ease: "expo.inOut",
        delay: inView ? 0.35 : 0,
        scrollTrigger: inView ? undefined : { trigger: el, start: "top 90%", once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
      const inView = el.getBoundingClientRect().top < window.innerHeight;
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease,
        delay: inView ? 0.55 : 0.1,
        scrollTrigger: inView ? undefined : { trigger: el, start: "top 90%", once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: -7 },
        { yPercent: 7, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-expand]").forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: "inset(0% 22% 0% 22% round 6px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 85%", end: "top 10%", scrub: true },
        },
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-spin]").forEach((el) => {
      gsap.fromTo(
        el,
        { rotate: 0 },
        { rotate: -90, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-scrub-words]").forEach((el) => {
      const words = el.querySelectorAll("[data-w]");
      gsap.fromTo(
        words,
        { opacity: 0.18 },
        { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } },
      );
    });

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.utils.toArray<HTMLElement>("[data-hscroll]").forEach((sec) => {
        const track = sec.querySelector<HTMLElement>("[data-track]");
        if (!track) return;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: sec,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
    });
  });
}
