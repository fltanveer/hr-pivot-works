"use client";

import { useEffect, useState } from "react";
import { GradientWave } from "@/components/ui/gradient-wave";

/** Event the hero's pause button sends, so one control stops all hero motion. */
export const HERO_PAUSE_EVENT = "hero:paused";

// Clearly present, still calm: mist base with pale cyan, light blue and teal tint from the logo scales.
const COLORS = ["#eaf6f7", "#aaebed", "#b1defe", "#c5f5fe"];
const DEFORM = { incline: 0.4, noiseAmp: 230, noiseFlow: 5 };
const FREQUENCY: [number, number] = [0.0001, 0.0007];

/**
 * Subtle animated backdrop for the home hero, in the brand's mist, pale cyan
 * and light navy. A white veil on the text side keeps copy at full contrast.
 */
export function HeroWave() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const onPause = (e: Event) => setPaused((e as CustomEvent<boolean>).detail);
    window.addEventListener(HERO_PAUSE_EVENT, onPause);
    return () => window.removeEventListener(HERO_PAUSE_EVENT, onPause);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <GradientWave colors={COLORS} isPlaying={!paused} deform={DEFORM} noiseFrequency={FREQUENCY} noiseSpeed={0.00001} />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgb(255 255 255 / 0.6) 0%, rgb(255 255 255 / 0.4) 36%, rgb(255 255 255 / 0) 62%), linear-gradient(180deg, rgb(255 255 255 / 0.85) 0%, rgb(255 255 255 / 0) 14%)",
        }}
      />
    </div>
  );
}
