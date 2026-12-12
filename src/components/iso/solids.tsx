/**
 * Richer solids for the page hero scenes, on the same projection as `iso.tsx`.
 *
 * Everything is an extrusion: a flat profile pushed along one world axis.
 * The outline comes from painting the swept shape once in ink, slightly
 * larger, and once in its own tone, so any profile (a key, a puzzle piece,
 * a speech bubble) gets a clean silhouette without hidden-line maths.
 */
import type { ReactNode } from "react";
import { pt, type V3 } from "./iso";

export type P2 = [number, number];
/** The axis a profile is pushed along. x: profile is (y, z). y: profile is (x, z). z: profile is (x, y). */
type Axis = "x" | "y" | "z";
export type Tone = "top" | "left" | "right" | "accent" | "accent-soft" | "ink";

const f = (n: number) => Math.round(n * 10) / 10;

/** Places a profile point in space. */
export const on = (axis: Axis, at: number, [u, v]: P2): V3 => (axis === "x" ? [at, u, v] : axis === "y" ? [u, at, v] : [u, v, at]);

const flat = (axis: Axis, at: number, pts: P2[]) => pts.map((p) => pt(...on(axis, at, p)) as P2);
const d2 = (pts: P2[], close = true) => `M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join("L")}${close ? "Z" : ""}`;

/** Same winding for every part, so overlapping parts of one path never cancel out. */
function wind(pts: P2[]): P2[] {
  let a = 0;
  pts.forEach(([x, y], i) => {
    const [nx, ny] = pts[(i + 1) % pts.length];
    a += x * ny - nx * y;
  });
  return a < 0 ? pts.slice().reverse() : pts;
}

/* ---------- Profiles ---------- */

/** Rounded rectangle, sampled so that 45° falls on a point. */
export function rr(u: number, v: number, w: number, h: number, r: number): P2[] {
  const q = Math.min(r, w / 2, h / 2);
  const centres: P2[] = [[u + w - q, v + h - q], [u + q, v + h - q], [u + q, v + q], [u + w - q, v + q]];
  return centres.flatMap(([cu, cv], c) =>
    [0, 1, 2, 3, 4].map((i): P2 => {
      const t = ((c + i / 4) * Math.PI) / 2;
      return [cu + q * Math.cos(t), cv + q * Math.sin(t)];
    }),
  );
}

export const disc = (u: number, v: number, r: number, n = 32): P2[] =>
  Array.from({ length: n }, (_, i) => [u + r * Math.cos((i / n) * Math.PI * 2), v + r * Math.sin((i / n) * Math.PI * 2)]);

/** A speech bubble: rounded panel with a tail on its lower edge. */
export function bubble(u: number, v: number, w: number, h: number, r: number, tail: number): P2[] {
  const p = rr(u, v, w, h, r);
  // rr() ends at the lower right corner after passing the lower left, so the tail sits between them.
  return [...p.slice(0, 15), [tail, v], [tail + 3, v - 13], [tail + 14, v], ...p.slice(15)];
}

/* ---------- Solids ---------- */

/** A profile pushed from `at` to `at + depth`. The cap nearest the viewer carries the detail. */
export function Solid({
  axis,
  profile,
  at,
  depth,
  cap = "top",
  side = "right",
  children,
}: {
  axis: Axis;
  profile: P2[];
  at: number;
  depth: number;
  cap?: Tone;
  side?: Tone;
  children?: ReactNode;
}) {
  const near = flat(axis, at + depth, profile);
  const far = flat(axis, at, profile);
  const swept = [
    near,
    far,
    ...near.map((p, i): P2[] => {
      const j = (i + 1) % near.length;
      return [p, near[j], far[j], far[i]];
    }),
  ]
    .map((part) => d2(wind(part)))
    .join("");
  return (
    <g>
      <g className="face">
        <path d={swept} className="sil" />
        <path d={swept} className={`f-${side}`} />
        {children}
      </g>
      <path d={d2(near)} className={`face f-${cap}`} />
      <path d={d2(near)} pathLength={1} className="ln" />
    </g>
  );
}

/**
 * The wall swept by an open line. Used when something passes through a solid,
 * so its inner wall can be painted before the traveller and its shell after.
 */
export function Sweep({ axis, pts, at, depth, tone = "right" }: { axis: Axis; pts: P2[]; at: number; depth: number; tone?: Tone }) {
  const near = flat(axis, at + depth, pts);
  const far = flat(axis, at, pts);
  const d = near
    .slice(1)
    .map((p, i) => d2(wind([near[i], p, far[i + 1], far[i]])))
    .join("");
  return (
    <g className="face">
      <path d={d} className="sil" />
      <path d={d} className={`f-${tone}`} />
    </g>
  );
}

/** A box with rounded upright edges and two-tone sides. */
export function Slab({
  x,
  y,
  z = 0,
  w,
  d,
  h,
  r = 4,
  cap = "top",
  left = "left",
  right = "right",
}: {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  r?: number;
  cap?: Tone;
  left?: Tone;
  right?: Tone;
}) {
  const p = rr(x, y, w, d, r);
  // From the right-hand silhouette (315°) round to the front edge (45°).
  const strip = [p[17], p[18], p[19], p[0], p[1], p[2]];
  const face = [...flat("z", z + h, strip), ...flat("z", z, strip).reverse()];
  const edge = [pt(...on("z", z + h, p[2])), pt(...on("z", z, p[2]))] as P2[];
  return (
    <g>
      <Solid axis="z" profile={p} at={z} depth={h} cap={cap} side={left}>
        <path d={d2(face)} className={`f-${right}`} />
      </Solid>
      {r <= 5 && h > 3 && <path d={d2(edge, false)} pathLength={1} className="ln" />}
    </g>
  );
}

/* ---------- Detail drawn on a surface ---------- */

/** A line on a plane. */
export function Mark({
  axis,
  at,
  pts,
  tone = "ink",
  dash,
  close,
  width,
  className = "",
}: {
  axis: Axis;
  at: number;
  pts: P2[];
  tone?: "ink" | "accent" | "faint" | "paper" | "cyan";
  dash?: boolean;
  close?: boolean;
  width?: number;
  className?: string;
}) {
  return (
    <path
      d={d2(flat(axis, at, pts), !!close)}
      pathLength={dash ? undefined : 1}
      className={`ln ${dash ? "ln-dash" : ""} ${tone === "ink" ? "" : `ln-${tone}`} ${className}`}
      style={width ? { strokeWidth: width } : undefined}
    />
  );
}

/** A filled shape on a plane, with or without its outline. */
export function Fill({ axis, at, pts, tone, line = true }: { axis: Axis; at: number; pts: P2[]; tone: Tone; line?: boolean }) {
  const d = d2(flat(axis, at, pts));
  return (
    <>
      <path d={d} className={`face f-${tone}`} />
      {line && <path d={d} pathLength={1} className="ln" />}
    </>
  );
}

/** Rows of text, as lines. `u` is the start, `v` the first row, rows step down by `gap`. */
export function TextLines({
  axis,
  at,
  u,
  v,
  widths,
  gap,
  tone = "faint",
  flip,
}: {
  axis: Axis;
  at: number;
  u: number;
  v: number;
  widths: number[];
  gap: number;
  tone?: "ink" | "accent" | "faint" | "paper" | "cyan";
  /** On x faces, reading runs toward lower y. */
  flip?: boolean;
}) {
  return (
    <>
      {widths.map((w, i) => (
        <Mark key={i} axis={axis} at={at} tone={tone} pts={[[u, v + gap * i], [u + (flip ? -w : w), v + gap * i]]} />
      ))}
    </>
  );
}

/** A grid of windows on an upright face. `lit` lists the cells that carry the accent. */
export function Windows({
  axis,
  at,
  u,
  v,
  cols,
  rows,
  w,
  h,
  gu,
  gv,
  lit = [],
}: {
  axis: "x" | "y";
  at: number;
  u: number;
  v: number;
  cols: number;
  rows: number;
  w: number;
  h: number;
  gu: number;
  gv: number;
  lit?: number[];
}) {
  return (
    <>
      {Array.from({ length: cols * rows }, (_, i) => {
        const cu = u + (i % cols) * (w + gu);
        const cv = v + Math.floor(i / cols) * (h + gv);
        return <Fill key={i} axis={axis} at={at} pts={[[cu, cv], [cu + w, cv], [cu + w, cv + h], [cu, cv + h]]} tone={lit.includes(i) ? "accent-soft" : "top"} />;
      })}
    </>
  );
}

/** Lettering that lies on a plane. */
export function Letter({ axis, at, u, v, size, children, tone = "ink" }: { axis: Axis; at: number; u: number; v: number; size: number; children: string; tone?: "ink" | "accent" }) {
  const [tx, ty] = pt(...on(axis, at, [u, v]));
  const m = axis === "y" ? ".866 .5 0 1" : axis === "x" ? ".866 -.5 0 1" : ".866 .5 -.866 .5";
  return (
    <text transform={`matrix(${m} ${f(tx)} ${f(ty)})`} textAnchor="middle" fontSize={size} className={`face iso-letter ${tone === "accent" ? "f-accent" : "f-ink"}`}>
      {children}
    </text>
  );
}

/* ---------- Things ---------- */

/** A person: rounded shoulders, round head. */
export function Person({ x, y, z = 0, s = 1, accent }: { x: number; y: number; z?: number; s?: number; accent?: boolean }) {
  const [cx, cy] = pt(x, y, z);
  const r = 14 * s;
  const ry = 8 * s;
  const h = 33 * s;
  const hr = 8.6 * s;
  const body = `M${f(cx - r)} ${f(cy)}A${f(r)} ${f(ry)} 0 0 0 ${f(cx + r)} ${f(cy)}L${f(cx + r * 0.9)} ${f(cy - h * 0.62)}C${f(cx + r * 0.84)} ${f(cy - h * 0.94)} ${f(cx + r * 0.45)} ${f(cy - h)} ${f(cx)} ${f(cy - h)}S${f(cx - r * 0.84)} ${f(cy - h * 0.94)} ${f(cx - r * 0.9)} ${f(cy - h * 0.62)}Z`;
  const shade = `M${f(cx + r * 0.2)} ${f(cy + ry * 0.98)}A${f(r)} ${f(ry)} 0 0 0 ${f(cx + r)} ${f(cy)}L${f(cx + r * 0.9)} ${f(cy - h * 0.62)}C${f(cx + r * 0.84)} ${f(cy - h * 0.94)} ${f(cx + r * 0.45)} ${f(cy - h)} ${f(cx)} ${f(cy - h)}C${f(cx + r * 0.5)} ${f(cy - h * 0.7)} ${f(cx + r * 0.42)} ${f(cy - h * 0.3)} ${f(cx + r * 0.2)} ${f(cy + ry * 0.98)}Z`;
  const hy = f(cy - h - hr * 0.62);
  return (
    <g>
      <g className="face">
        <path d={body} className={accent ? "f-accent-soft" : "f-top"} />
        <path d={shade} className={accent ? "f-accent" : "f-right"} />
      </g>
      <path d={body} pathLength={1} className="ln" />
      <circle cx={f(cx)} cy={hy} r={f(hr)} className={`face ${accent ? "f-accent-soft" : "f-top"}`} />
      <circle cx={f(cx)} cy={hy} r={f(hr)} pathLength={1} className="ln" />
    </g>
  );
}

/** A round column: cups, stools, tables, pots. */
export function Drum({ x, y, z = 0, r, h, cap = "top", side = "left" }: { x: number; y: number; z?: number; r: number; h: number; cap?: Tone; side?: Tone }) {
  return <Solid axis="z" profile={disc(x, y, r)} at={z} depth={h} cap={cap} side={side} />;
}

export function Plant({ x, y, z = 0, s = 1 }: { x: number; y: number; z?: number; s?: number }) {
  const [cx, cy] = pt(x, y, z + 14 * s);
  const leaf = (dx: number, dy: number, bend: number) =>
    `M${f(cx)} ${f(cy)}Q${f(cx + (dx * 0.2 - bend) * s)} ${f(cy + dy * 0.7 * s)} ${f(cx + dx * s)} ${f(cy + dy * s)}Q${f(cx + (dx * 0.9 + bend) * s)} ${f(cy + dy * 0.3 * s)} ${f(cx)} ${f(cy)}Z`;
  return (
    <g>
      <Drum x={x} y={y} z={z} r={9 * s} h={14 * s} />
      {[leaf(-17, -24, 6), leaf(17, -24, -6), leaf(-7, -38, 8), leaf(9, -36, -8)].map((d, i) => (
        <g key={i}>
          <path d={d} className={`face ${i % 2 ? "f-right" : "f-accent-soft"}`} />
          <path d={d} pathLength={1} className="ln" />
        </g>
      ))}
    </g>
  );
}

export function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const [cx, cy] = pt(x, y);
  const r = 17 * s;
  return (
    <g>
      <path d={`M${f(cx)} ${f(cy)}V${f(cy - 26 * s)}`} pathLength={1} className="ln" />
      <ellipse cx={f(cx)} cy={f(cy - 42 * s)} rx={f(r)} ry={f(r * 1.25)} className="face f-left" />
      <path
        d={`M${f(cx + r * 0.2)} ${f(cy - 42 * s + r * 1.22)}A${f(r)} ${f(r * 1.25)} 0 0 0 ${f(cx + r * 0.2)} ${f(cy - 42 * s - r * 1.22)}Q${f(cx + r * 0.9)} ${f(cy - 42 * s)} ${f(cx + r * 0.2)} ${f(cy - 42 * s + r * 1.22)}Z`}
        className="face f-right"
      />
      <ellipse cx={f(cx)} cy={f(cy - 42 * s)} rx={f(r)} ry={f(r * 1.25)} pathLength={1} className="ln" />
      <path d={`M${f(cx)} ${f(cy - 26 * s)}V${f(cy - 40 * s)}M${f(cx)} ${f(cy - 31 * s)}L${f(cx + 6 * s)} ${f(cy - 37 * s)}`} pathLength={1} className="ln" />
    </g>
  );
}

/** Armchair, 60 units square, with its sitter placed between the arms. `x`/`y` is the back corner. */
export function Armchair({ x, y, facing, children }: { x: number; y: number; facing: "x" | "y"; children?: ReactNode }) {
  const c = facing === "x";
  return (
    <g>
      {c ? <Slab x={x} y={y} w={14} d={60} h={50} r={6} /> : <Slab x={x} y={y} w={60} d={14} h={50} r={6} />}
      {c ? <Slab x={x + 8} y={y} w={50} d={12} h={30} r={5} /> : <Slab x={x} y={y + 8} w={12} d={50} h={30} r={5} />}
      {c ? <Slab x={x + 14} y={y + 12} w={44} d={36} h={18} r={5} /> : <Slab x={x + 12} y={y + 14} w={36} d={44} h={18} r={5} />}
      {children}
      {c ? <Slab x={x + 8} y={y + 48} w={50} d={12} h={30} r={5} /> : <Slab x={x + 48} y={y + 8} w={12} d={50} h={30} r={5} />}
    </g>
  );
}

/** A desk with a screen facing the viewer's left. `x`/`y` is the back corner. */
export function Desk({ x, y, children }: { x: number; y: number; children?: ReactNode }) {
  return (
    <g>
      <Slab x={x + 4} y={y + 4} w={5} d={38} h={28} r={1} />
      <Slab x={x + 71} y={y + 4} w={5} d={38} h={28} r={1} />
      <Slab x={x} y={y} z={28} w={80} d={46} h={5} r={4} />
      <Slab x={x + 33} y={y + 12} z={33} w={14} d={10} h={2} r={2} />
      <Slab x={x + 38} y={y + 14} z={35} w={4} d={4} h={8} r={1} />
      <Solid axis="y" profile={rr(x + 14, 42, 52, 34, 3)} at={y + 14} depth={4} cap="ink" />
      {children}
      <Slab x={x + 22} y={y + 30} z={33} w={32} d={10} h={2} r={2} />
    </g>
  );
}

/* ---------- Movement ---------- */

/**
 * Moves its children between world positions on a loop. Keys are
 * [percent, position, opacity?]; positions are offsets from where the
 * children are drawn. Nothing moves when reduced motion is requested.
 */
export function Move({
  id,
  dur,
  keys,
  delay = 0,
  ease = "cubic-bezier(0.65, 0, 0.35, 1)",
  children,
}: {
  id: string;
  dur: number;
  keys: [number, V3, number?][];
  delay?: number;
  ease?: string;
  children: ReactNode;
}) {
  const frames = keys
    .map(([at, p, o]) => {
      const [x, y] = pt(...p);
      return `${f(at)}%{transform:translate(${f(x)}px,${f(y)}px)${o === undefined ? "" : `;opacity:${o}`}}`;
    })
    .join("");
  return (
    <g className={`mv-${id}`}>
      <style>{`@keyframes mv-${id}{${frames}}@media (prefers-reduced-motion:no-preference){.mv-${id}{animation:mv-${id} ${dur}s ${ease} ${delay}s infinite both}}`}</style>
      {children}
    </g>
  );
}

/** Keys for travelling a polyline at an even speed between two percentages. */
export function along(pts: V3[], from: number, to: number): [number, V3][] {
  const len = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(...pts[i].map((v, k) => v - pts[i - 1][k])));
  const total = len[len.length - 1];
  return pts.map((p, i) => [from + ((to - from) * len[i]) / total, p.map((v, k) => v - pts[0][k]) as V3]);
}
