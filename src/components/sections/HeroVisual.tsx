"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { HERO_PAUSE_EVENT } from "./HeroWave";
import { Iso, Ring, pt } from "@/components/iso/iso";
import { Armchair, Desk, Drum, Fill, Mark, Person, Plant, Slab, Sweep, TextLines, Tree, disc, rr, type P2 } from "@/components/iso/solids";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * The hero figure, and the site's one orchestrated moment.
 *
 * It shows the method rather than decorating it: a confidential conversation
 * (left), the work as it is (a pile of paper and boxes, front), the pivot (the
 * arch from the logo), the work in order (the tray, back) and people on rising
 * steps. Repetitive tasks, the teal cubes, ride the belt through the arch one
 * at a time. The people stay, and step up.
 */
const SIZE = 24;
const LANE_X = 20 - SIZE / 2;
const BELT_Z = 16;
const TRAY_Z = 10;

// Filing slots. The pitch is wide enough that a cube in one slot never
// overlaps the cube in the slot behind or beside it once projected.
const SLOT = 40;
const SLOT_X = [-140, -72];
const SLOT_Y = [-232, -164];
const INSET = (SLOT - SIZE) / 2;

// Where each task starts (on the pile) and where it is filed.
const TOKENS: { from: [number, number, number]; to: [number, number, number] }[] = [
  { from: [-18, 172, 50], to: [SLOT_X[0] + INSET, SLOT_Y[0] + INSET, TRAY_Z] },
  { from: [56, 180, 42], to: [SLOT_X[1] + INSET, SLOT_Y[0] + INSET, TRAY_Z] },
  { from: [-88, 206, 24], to: [SLOT_X[0] + INSET, SLOT_Y[1] + INSET, TRAY_Z] },
];

const LANE_IN: [number, number, number] = [LANE_X, 122, BELT_Z];
const LANE_OUT: [number, number, number] = [LANE_X, -116, BELT_Z];

// The pivot: two concentric curves on short legs, as in the logo.
const ARCH = { xc: 20, y: 4, depth: 40, leg: 46, outer: 94, inner: 58 };
const curve = (r: number): P2[] => [
  [ARCH.xc - r, 0],
  ...Array.from({ length: 33 }, (_, i): P2 => {
    const t = Math.PI - (Math.PI * i) / 32;
    return [ARCH.xc + r * Math.cos(t), ARCH.leg + r * Math.sin(t)];
  }),
  [ARCH.xc + r, 0],
];
const OUTER = curve(ARCH.outer);
const INNER = curve(ARCH.inner);

const STEPS = [
  { y: -226, h: 96, accent: true },
  { y: -152, h: 64, accent: false },
  { y: -78, h: 32, accent: false },
];

/** Screen-space offset between two world points. */
function delta(a: [number, number, number], b: [number, number, number]) {
  const [ax, ay] = pt(...a);
  const [bx, by] = pt(...b);
  return { x: bx - ax, y: by - ay };
}

const CARDS = [
  { n: "01", title: "Listen first", body: "What do your people actually do every day?", pos: "sm:left-0 sm:top-[-7%]" },
  { n: "02", title: "Redesign the work", body: "AI takes the tedious tasks.", pos: "sm:bottom-0 sm:left-[12%] lg:left-0 xl:left-[12%]" },
  { n: "03", title: "Lead the change", body: "People step into work that needs judgment.", pos: "sm:right-0 sm:top-[-10%] lg:right-0" },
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
      const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.4, delay: 2, paused: true });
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
        .to(tokens, { opacity: 0, duration: 0.45, ease: "power1.out" }, "+=1.1")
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
    <div ref={root} data-hero-anim data-paused={paused} className="hero-scene relative mx-auto w-full max-w-[720px] lg:-mr-6 lg:w-[calc(100%+1.5rem)] lg:max-w-none">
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
          <path d={`M${rr(-250, -250, 500, 500, 34).map(([x, y]) => pt(x + 20, y + 20, -50).join(" ")).join("L")}Z`} className="iso-shadow" />
          <Slab x={-250} y={-250} z={-20} w={500} d={500} h={20} r={32} />
          <Mark axis="z" at={0} tone="faint" close pts={rr(-236, -236, 472, 472, 22)} />

          <Tree x={-206} y={-206} s={1.5} />
          <Tree x={22} y={-216} s={1.3} />

          {/* Where tasks end up: a tray with a place for each */}
          <Slab x={-152} y={-244} w={132} d={132} h={TRAY_Z} r={10} />
          {SLOT_X.map((x) => SLOT_Y.map((y) => <Fill key={`${x}${y}`} axis="z" at={TRAY_Z} pts={rr(x, y, SLOT, SLOT, 6)} tone="left" />))}

          {/* Listening comes first: two people inside a confidential circle */}
          <Fill axis="z" at={0} pts={disc(-146, 34, 84, 48)} tone="left" line={false} />
          <Ring x={-146} y={34} r={84} dash accent />
          <Armchair x={-236} y={2} facing="x">
            <Person x={-196} y={32} z={18} s={1.2} />
          </Armchair>
          <Armchair x={-166} y={-72} facing="y">
            <Person x={-136} y={-32} z={18} s={1.2} />
          </Armchair>
          <Drum x={-126} y={48} r={26} h={20} />
          <Slab x={-134} y={42} z={20} w={20} d={25} h={2} r={2} />
          <TextLines axis="z" at={22.5} u={-130} v={48} gap={6} widths={[12, 12, 7]} tone="accent" />

          {/* People on rising steps */}
          {STEPS.map((step, i) => (
            <g key={step.y}>
              <Slab x={92} y={step.y} w={132} d={74} h={step.h} r={3} cap={step.accent ? "accent-soft" : "top"} />
              <Mark axis="z" at={step.h} tone="faint" pts={[[100, step.y + 67], [216, step.y + 67]]} />
              {step.accent && (
                <>
                  <Mark axis="y" at={step.y + 22} width={3} pts={[[196, 96], [196, 172]]} />
                  <Fill axis="y" at={step.y + 22} pts={[[196, 172], [240, 159], [196, 143]]} tone="accent" />
                </>
              )}
              <g className={`step-pawn-${2 - i}`}>
                <Person x={150} y={step.y + 36} z={step.h} s={1.45} accent={step.accent} />
              </g>
            </g>
          ))}

          {/* The belt, and the pivot's inner wall. Its shell is drawn after the cubes so they pass underneath. */}
          <Sweep axis="y" pts={INNER} at={ARCH.y} depth={ARCH.depth} tone="right" />
          <Slab x={-4} y={-120} w={8} d={268} h={10} r={2} />
          <Slab x={36} y={-120} w={8} d={268} h={10} r={2} />
          <Slab x={-8} y={-124} z={8} w={56} d={276} h={8} r={8} />
          {Array.from({ length: 16 }, (_, i) => (
            <Mark key={i} axis="z" at={BELT_Z} tone="faint" pts={[[-2, -112 + i * 16.8], [42, -112 + i * 16.8]]} />
          ))}

          {/* The work as it is: paper and boxes, piled up */}
          <Slab x={-42} y={158} w={66} d={58} h={26} r={3} />
          <Mark axis="z" at={26} pts={[[-9, 158], [-9, 216]]} tone="faint" />
          {[0, 1, 2, 3].map((i) => (
            <Slab key={i} x={-34 + ((i * 5) % 8)} y={164 + ((i * 7) % 9)} z={26 + i * 6} w={46} d={38} h={5} r={2} />
          ))}
          <Slab x={44} y={166} w={44} d={50} h={42} r={3} />
          <Fill axis="y" at={216} pts={rr(52, 10, 18, 12, 2)} tone="top" />
          <Slab x={-98} y={196} w={46} d={42} h={24} r={3} />
          <Fill axis="y" at={238} pts={rr(-90, 7, 16, 9, 2)} tone="top" />

          {/* Repetitive tasks */}
          {TOKENS.map((t, i) => (
            <g key={i} className="token">
              <Slab x={t.from[0]} y={t.from[1]} z={t.from[2]} w={SIZE} d={SIZE} h={SIZE} r={4} cap="accent-soft" left="accent-soft" right="accent" />
            </g>
          ))}

          {/* The pivot, shell and front face */}
          {/* Only the part of the shell that faces the viewer: from 135° round to the right foot. */}
          <Sweep axis="y" pts={OUTER.slice(9)} at={ARCH.y} depth={ARCH.depth} tone="accent" />
          <Fill axis="y" at={ARCH.y + ARCH.depth} pts={[...OUTER, ...INNER.slice().reverse()]} tone="accent-soft" />
          <Mark axis="y" at={ARCH.y + ARCH.depth} tone="paper" width={3} pts={curve((ARCH.outer + ARCH.inner) / 2).slice(1, -1)} />

          {/* The work that needs judgment */}
          <Desk x={150} y={92}>
            <Mark axis="y" at={110} tone="cyan" width={2.4} pts={[[172, 52], [182, 60], [192, 55], [206, 67]]} />
          </Desk>
          <Person x={192} y={166} s={1.45} />
          <Plant x={214} y={46} s={1.2} />
          <Plant x={-214} y={196} s={1.3} />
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
