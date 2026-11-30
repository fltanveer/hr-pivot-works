"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { HERO_PAUSE_EVENT } from "./HeroWave";
import { Arch, Box, Cylinder, Iso, Path3, Pawn, Ring, Tile, pt } from "@/components/iso/iso";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * The hero figure, and the site's one orchestrated moment.
 *
 * It shows the method rather than decorating it: the work as it is (a
 * tangled stack, front left), the pivot (the arch from the logo), and the
 * work as it could be (tidy slots, back right) with people on rising steps.
 * Repetitive tasks, the teal cubes, travel through the arch one at a time.
 * The people stay, and step up.
 */
const SIZE = 22;
const LANE_X = 20 - SIZE / 2;

// Filing slots. The pitch is wide enough that a cube in one slot never
// overlaps the cube in the slot behind or beside it once projected.
const SLOT = 36;
const SLOT_X = [-134, -66];
const SLOT_Y = [-234, -166];
const INSET = (SLOT - SIZE) / 2;

// Where each task starts (on the tangled stack) and where it is filed.
const TOKENS: { from: [number, number, number]; to: [number, number, number] }[] = [
  { from: [-14, 168, 44], to: [SLOT_X[0] + INSET, SLOT_Y[0] + INSET, 0] },
  { from: [47, 176, 38], to: [SLOT_X[1] + INSET, SLOT_Y[0] + INSET, 0] },
  { from: [-76, 209, 16], to: [SLOT_X[0] + INSET, SLOT_Y[1] + INSET, 0] },
];

const LANE_IN: [number, number, number] = [LANE_X, 139, 0];
const LANE_OUT: [number, number, number] = [LANE_X, -112, 0];

/** Screen-space offset between two world points. */
function delta(a: [number, number, number], b: [number, number, number]) {
  const [ax, ay] = pt(...a);
  const [bx, by] = pt(...b);
  return { x: bx - ax, y: by - ay };
}

const CARDS = [
  { n: "01", title: "Listen first", body: "What do your people actually do every day?", pos: "sm:left-0 sm:top-[2%]" },
  { n: "02", title: "Redesign the work", body: "AI takes the tedious tasks.", pos: "sm:bottom-0 sm:left-[12%]" },
  { n: "03", title: "Lead the change", body: "People step into work that needs judgment.", pos: "sm:right-0 sm:top-[-2%] lg:right-2" },
];

export function HeroVisual() {
  const root = useRef<HTMLDivElement>(null);
  const loopRef = useRef<gsap.core.Timeline | null>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  // The loop runs longer than five seconds beside text, so visitors can stop it.
  const togglePaused = () => {
    const next = !paused;
    pausedRef.current = next;
    setPaused(next);
    if (next) loopRef.current?.pause();
    else loopRef.current?.play();
    window.dispatchEvent(new CustomEvent(HERO_PAUSE_EVENT, { detail: next }));
  };

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const q = gsap.utils.selector(root);
      const lines = q(".ln:not(.ln-dash)");
      const tokens = q<SVGGElement>(".token");

      gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });

      // Intro: the scene draws itself, then the labels arrive.
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .set(root.current, { opacity: 1 })
        .from(q(".scene"), { y: 28, opacity: 0, duration: 0.9 })
        .to(lines, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut", stagger: { amount: 0.9 } }, 0.15)
        .from(q(".face"), { opacity: 0, duration: 0.7, stagger: { amount: 0.8 } }, 0.45)
        .from(q(".ln-dash"), { opacity: 0, duration: 0.6 }, 1.2)
        .from(q(".hero-card"), { y: 16, opacity: 0, duration: 0.7, stagger: 0.12 }, 1.1);

      // Loop: tasks leave the stack, pass through the arch, and are filed.
      const loop = gsap.timeline({ repeat: -1, repeatDelay: 1.4, delay: 2.6, paused: true });
      TOKENS.forEach((t, i) => {
        const el = tokens[i];
        const a = delta(t.from, LANE_IN);
        const b = delta(t.from, LANE_OUT);
        const c = delta(t.from, t.to);
        const at = i * 1.15;
        loop
          .to(el, { x: a.x, y: a.y, duration: 0.8, ease: "power2.inOut" }, at)
          .to(el, { x: b.x, y: b.y, duration: 1.7, ease: "power1.inOut" }, at + 0.8)
          .to(el, { x: c.x, y: c.y, duration: 0.8, ease: "power2.out" }, at + 2.5)
          // Someone steps up as each task lands.
          .to(q(`.step-pawn-${i}`), { y: -9, duration: 0.3, ease: "power2.out", yoyo: true, repeat: 1 }, at + 3.2);
      });
      loop
        .to(tokens, { opacity: 0, duration: 0.45, ease: "power1.out" }, "+=1.8")
        .set(tokens, { x: 0, y: 0 })
        .to(tokens, { opacity: 1, duration: 0.6, ease: "power1.out", stagger: 0.08 });

      // Only run while the hero is on screen.
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (self.isActive && !pausedRef.current ? loop.play() : loop.pause()),
      });
      loopRef.current = loop;
      if (ScrollTrigger.isInViewport(root.current!)) loop.play();
    },
    { scope: root },
  );

  return (
    <div ref={root} data-hero-anim data-paused={paused} className="relative mx-auto w-full max-w-[720px] lg:-mr-6 lg:w-[calc(100%+1.5rem)] lg:max-w-none">
      <div className="relative aspect-[872/600]">
      <Iso
        viewBox="64 44 872 600"
        ox={500}
        oy={335}
        draw={false}
        strokeWidth={2}
        className="absolute inset-0 h-full w-full"
        title="Isometric illustration: repetitive tasks move from a tangled stack, through an arch, into tidy order, while people stand on rising steps."
      >
        <g className="scene">
          <Box x={-250} y={-250} z={-14} w={500} d={500} h={14} />

          {/* The route the work takes */}
          <Path3 pts={[[20, 150, 0], [20, -101, 0], [-22, -124, 0]]} dash accent />

          {/* Where tasks end up: in order */}
          {SLOT_X.map((x) => SLOT_Y.map((y) => <Tile key={`${x}${y}`} x={x} y={y} w={SLOT} d={SLOT} dash />))}

          {/* Listening comes first: two people and a confidential circle */}
          <Ring x={-178} y={2} r={62} dash />
          <Pawn x={-186} y={-38} r={11} h={34} />
          <Cylinder x={-178} y={2} r={15} h={14} />
          <Pawn x={-170} y={44} r={11} h={34} />

          {/* People on rising steps */}
          <Box x={90} y={-220} w={120} d={70} h={90} />
          <g className="step-pawn-2">
            <Pawn x={150} y={-185} z={90} r={11} h={34} accent />
          </g>
          <Box x={90} y={-150} w={120} d={70} h={60} />
          <g className="step-pawn-1">
            <Pawn x={150} y={-115} z={60} r={11} h={34} />
          </g>
          <Box x={90} y={-80} w={120} d={70} h={30} />
          <g className="step-pawn-0">
            <Pawn x={150} y={-45} z={30} r={11} h={34} />
          </g>

          {/* The pivot, inner wall. Its front is drawn after the cubes so they pass underneath. */}
          <Arch xc={20} y={10} d={30} R={90} ri={60} leg={40} part="back" />

          {/* The work as it is: a tangled stack */}
          <Box x={-40} y={150} w={64} d={56} h={24} />
          <Box x={-28} y={160} z={24} w={46} d={40} h={20} />
          <Box x={40} y={165} w={36} d={44} h={38} />
          <Box x={-84} y={202} w={34} d={34} h={16} />

          {/* Repetitive tasks */}
          {TOKENS.map((t, i) => (
            <g key={i} className="token">
              <Box x={t.from[0]} y={t.from[1]} z={t.from[2]} w={SIZE} d={SIZE} h={SIZE} accent />
            </g>
          ))}

          {/* The pivot, outer surface and front face */}
          <Arch xc={20} y={10} d={30} R={90} ri={60} leg={40} part="front" />
        </g>
      </Iso>
        <button
          type="button"
          onClick={togglePaused}
          aria-pressed={paused}
          className="absolute bottom-1 right-1 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/90 text-navy-800 transition-colors duration-150 hover:border-navy-900 motion-reduce:hidden"
        >
          <span className="sr-only">Pause hero animation</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden focusable="false">
            {paused ? <path d="M3 1.5v11l9-5.5z" /> : <path d="M2.5 1.5h3v11h-3zM8.5 1.5h3v11h-3z" />}
          </svg>
        </button>
      </div>

      {/* Labels float over the figure from sm up; on phones they sit beneath it. */}
      <ul aria-label="The approach in three moves" className="mt-2 grid gap-2 sm:mt-0 sm:block">
        {CARDS.map((c) => (
          <li key={c.n} className={`hero-card-float sm:absolute ${c.pos}`}>
            <div className="hero-card rounded-[10px] border border-line bg-white p-3.5 sm:w-[196px] sm:border-0 sm:shadow-(--shadow-float)">
              <p className="flex items-baseline gap-2 text-sm font-semibold text-navy-900">
                <span className="text-xs font-semibold tabular-nums text-teal-600">{c.n}</span>
                {c.title}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-navy-600">{c.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
