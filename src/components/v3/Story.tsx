"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { STEPS } from "@/content/site";
import { STEP_IMG } from "@/content/v3";

/**
 * Scroll storytelling: the photo stays pinned while the six steps pass beside it.
 * The step crossing the middle of the screen lights up and swaps the photo.
 */
export function Story({ only }: { only?: number[] }) {
  const steps = STEPS.map((s, i) => ({ ...s, i })).filter((s) => !only || only.includes(s.i));
  const [active, setActive] = useState(steps[0].i);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="max-lg:hidden lg:col-span-6">
        {/* Sticky lives on this wrapper: the .window rule sets position: relative, which would cancel it.
            The photo is centred in the space under the nav and never taller than the screen. */}
        <div className="story-pin">
          <div className="window h-full w-full">
          {steps.map((s) => {
            const img = STEP_IMG[s.i];
            return (
              <div key={s.i} className="story-img" data-active={active === s.i}>
                <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="50vw" className="size-full object-cover" />
              </div>
            );
          })}
          <div className="glass absolute bottom-5 left-5 flex items-center gap-3 px-4 py-3">
            <span className="dot amber" />
            <span className="mono !text-[var(--text)]">
              Phase {String(active + 1).padStart(2, "0")} {"//"} {STEPS[active].name}
            </span>
          </div>
          </div>
        </div>
      </div>
      <ol className="lg:col-span-5 lg:col-start-8">
        {steps.map((s, n) => (
          <li
            key={s.i}
            ref={(el) => {
              refs.current[n] = el;
            }}
            data-i={s.i}
            data-active={active === s.i}
            className="story-step flex flex-col justify-center py-10 max-lg:!opacity-100 lg:min-h-[70vh]"
          >
            <p className="mono">
              Phase {String(s.i + 1).padStart(2, "0")} {"//"} {s.name}
            </p>
            <h3 className="disp mt-4">{s.name}</h3>
            <p className="body-lg dim mt-5 max-w-[44ch]">{s.body}</p>
            <div className="pic mt-8 aspect-[4/3] lg:hidden">
              <Image src={STEP_IMG[s.i].src} alt={STEP_IMG[s.i].alt} width={STEP_IMG[s.i].w} height={STEP_IMG[s.i].h} sizes="100vw" />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
