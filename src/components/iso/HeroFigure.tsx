"use client";

import { useState, type ReactNode } from "react";
import { HERO_PAUSE_EVENT } from "@/components/sections/HeroWave";

/** Frame for a hero scene. The scene loops beside text, so visitors can stop it (and the wave behind it). */
export function HeroFigure({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const toggle = () => {
    setPaused(!paused);
    window.dispatchEvent(new CustomEvent(HERO_PAUSE_EVENT, { detail: !paused }));
  };
  return (
    <div className="hero-scene relative mx-auto w-full max-w-[560px] lg:-mr-8 lg:w-[calc(100%+3.5rem)] lg:max-w-none" data-paused={paused}>
      {children}
      <button
        type="button"
        onClick={toggle}
        aria-pressed={paused}
        className="absolute bottom-0 right-0 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/90 text-navy-800 transition-colors duration-150 hover:border-navy-900 motion-reduce:hidden lg:right-8"
      >
        <span className="sr-only">Pause hero animation</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden focusable="false">
          {paused ? <path d="M3 1.5v11l9-5.5z" /> : <path d="M2.5 1.5h3v11h-3zM8.5 1.5h3v11h-3z" />}
        </svg>
      </button>
    </div>
  );
}
