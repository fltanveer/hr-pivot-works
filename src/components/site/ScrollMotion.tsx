"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __motionFailsafe?: number;
  }
}

/**
 * Site-wide scroll motion, one system for every page.
 *
 *   [data-reveal]     fade + 18px rise, once, batched with a 70ms stagger
 *   [data-iso-draw]   isometric hairlines draw in, then faces fill
 *   [data-words]      words settle from muted to full ink as they pass
 *
 * Tokens: 0.8s / power3.out for entrances, 1.1s / power2.inOut for line
 * drawing. Nothing pins, nothing scrubs layout, nothing replays.
 * Reduced motion: this component does nothing and CSS leaves content visible.
 *
 * On a route change the previous page's elements are already gone, so the
 * cleanup only kills triggers and tweens. It never tries to revert styles on
 * detached nodes.
 */
export function ScrollMotion() {
  const pathname = usePathname();
  // Wait two frames so React has finished hydrating the page before GSAP writes inline styles.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let b = 0;
    const a = requestAnimationFrame(() => (b = requestAnimationFrame(() => setReady(true))));
    return () => {
      cancelAnimationFrame(a);
      cancelAnimationFrame(b);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.clearTimeout(window.__motionFailsafe);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const triggers: ScrollTrigger[] = [];
    const tweens: gsap.core.Animation[] = [];

    // Content inside <Suspense> can arrive after this effect runs, so each
    // element is registered once, whenever it shows up and has hydrated (see Late).
    const seen = new WeakSet<Element>();
    const fresh = <T extends Element>(selector: string) =>
      gsap.utils.toArray<T>(selector).filter((el) => !seen.has(el) && !el.closest('[data-late="waiting"]') && (seen.add(el), true));

    const scan = () => {
      const reveals = fresh<HTMLElement>("[data-reveal]");
      if (reveals.length) {
        triggers.push(
          ...ScrollTrigger.batch(reveals, {
            start: "top 90%",
            once: true,
            onEnter: (els) => {
              tweens.push(gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, overwrite: true }));
            },
          }),
        );
      }

      fresh<SVGSVGElement>("[data-iso-draw]").forEach((svg) => {
        const lines = Array.from(svg.querySelectorAll(".ln:not(.ln-dash)"));
        const dashed = Array.from(svg.querySelectorAll(".ln.ln-dash"));
        const faces = Array.from(svg.querySelectorAll(".face"));
        const tl = gsap.timeline({ paused: true });
        if (lines.length) tl.to(lines, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut", stagger: { amount: 0.5 } }, 0);
        if (faces.length) tl.to(faces, { opacity: 1, duration: 0.7, ease: "power2.out", stagger: { amount: 0.4 } }, 0.3);
        if (dashed.length) tl.to(dashed, { opacity: 1, duration: 0.6, ease: "power2.out" }, 0.9);
        tweens.push(tl);
        triggers.push(ScrollTrigger.create({ trigger: svg, start: "top 88%", once: true, onEnter: () => tl.play() }));
      });

      fresh<HTMLElement>("[data-words]").forEach((el) => {
        const words = Array.from(el.querySelectorAll(".w"));
        if (!words.length) return;
        const tween = gsap.to(words, { opacity: 1, ease: "none", stagger: 0.12, paused: true });
        tweens.push(tween);
        triggers.push(
          ScrollTrigger.create({
            trigger: el,
            start: "top 82%",
            end: "bottom 55%",
            // Scroll position drives the tween; the short tween smooths it.
            onUpdate: (self) => gsap.to(tween, { progress: self.progress, duration: 0.4, ease: "power2.out", overwrite: true }),
          }),
        );
      });
    };

    scan();
    let frame = 0;
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    const main = document.getElementById("main");
    if (main) observer.observe(main, { childList: true, subtree: true, attributeFilter: ["data-late"] });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      triggers.forEach((t) => t.kill());
      tweens.forEach((t) => t.kill());
    };
  }, [pathname, ready]);

  return null;
}
