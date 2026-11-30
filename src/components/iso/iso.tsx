/**
 * Isometric illustration kit.
 *
 * One true-isometric projection (30°), one hairline weight, round joins,
 * paper faces with a single shade on the side faces, one accent.
 * Everything is placed in world units through `pt()`; nothing is drawn
 * by eye, so every figure on the site shares the same angle and scale.
 *
 * World axes: +x runs down-right, +y runs down-left, +z is up.
 * Paint order is manual: draw back (low x + y) to front.
 */
import type { ReactNode } from "react";

const C30 = Math.cos(Math.PI / 6);

export type V3 = [number, number, number];

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Project a world point to SVG user units. */
export function pt(x: number, y: number, z = 0): [number, number] {
  return [r2((x - y) * C30), r2((x + y) / 2 - z)];
}

const cmd = (pts: V3[]) => pts.map((p) => pt(...p).join(" ")).join("L");
export const poly = (pts: V3[]) => `M${cmd(pts)}Z`;
export const polyline = (pts: V3[]) => `M${cmd(pts)}`;

type Tone = "top" | "left" | "right" | "accent" | "accent-soft";

/** A filled face with its hairline outline. `pathLength=1` lets the line draw in. */
export function Face({ d, tone, dash, className = "" }: { d: string; tone: Tone; dash?: boolean; className?: string }) {
  return (
    <>
      <path d={d} className={`face f-${tone} ${className}`} />
      <path d={d} pathLength={dash ? undefined : 1} className={`ln ${dash ? "ln-dash" : ""}`} />
    </>
  );
}

export function Box({
  x,
  y,
  z = 0,
  w,
  d,
  h,
  accent,
}: {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  accent?: boolean | "top";
}) {
  const x1 = x + w;
  const y1 = y + d;
  const z1 = z + h;
  const all = accent === true;
  return (
    <g>
      <Face tone={all ? "accent-soft" : "left"} d={poly([[x, y1, z1], [x1, y1, z1], [x1, y1, z], [x, y1, z]])} />
      <Face tone={all ? "accent" : "right"} d={poly([[x1, y, z1], [x1, y1, z1], [x1, y1, z], [x1, y, z]])} />
      <Face tone={accent ? "accent-soft" : "top"} d={poly([[x, y, z1], [x1, y, z1], [x1, y1, z1], [x, y1, z1]])} />
    </g>
  );
}

/** A flat outline on the floor (slot, zone, footprint). */
export function Tile({
  x,
  y,
  z = 0,
  w,
  d,
  dash,
  accent,
  filled,
}: {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  dash?: boolean;
  accent?: boolean;
  filled?: boolean;
}) {
  const path = poly([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]]);
  return (
    <g>
      {filled && <path d={path} className={`face ${accent ? "f-accent-soft" : "f-left"}`} />}
      <path d={path} pathLength={dash ? undefined : 1} className={`ln ${dash ? "ln-dash" : ""} ${accent ? "ln-accent" : ""}`} />
    </g>
  );
}

/** A line across the floor or through space. */
export function Path3({ pts, dash, accent, faint }: { pts: V3[]; dash?: boolean; accent?: boolean; faint?: boolean }) {
  return (
    <path
      d={polyline(pts)}
      pathLength={dash ? undefined : 1}
      className={`ln ${dash ? "ln-dash" : ""} ${accent ? "ln-accent" : ""} ${faint ? "ln-faint" : ""}`}
    />
  );
}

/** A circle lying on the floor projects to this ellipse. */
const RX = Math.SQRT2 * C30;
const RY = Math.SQRT2 / 2;

export function Ring({ x, y, z = 0, r, dash, accent }: { x: number; y: number; z?: number; r: number; dash?: boolean; accent?: boolean }) {
  const [cx, cy] = pt(x, y, z);
  return (
    <ellipse
      cx={cx}
      cy={cy}
      rx={r2(r * RX)}
      ry={r2(r * RY)}
      pathLength={dash ? undefined : 1}
      className={`ln ${dash ? "ln-dash" : ""} ${accent ? "ln-accent" : ""}`}
    />
  );
}

export function Cylinder({ x, y, z = 0, r, h, accent }: { x: number; y: number; z?: number; r: number; h: number; accent?: boolean }) {
  const [cx, cy] = pt(x, y, z);
  const rx = r2(r * RX);
  const ry = r2(r * RY);
  const body = `M${cx - rx} ${cy - h}L${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}L${cx + rx} ${cy - h}Z`;
  return (
    <g>
      <path d={body} className="face f-left" />
      <path d={body} pathLength={1} className="ln" />
      <ellipse cx={cx} cy={cy - h} rx={rx} ry={ry} className={`face ${accent ? "f-accent-soft" : "f-top"}`} />
      <ellipse cx={cx} cy={cy - h} rx={rx} ry={ry} pathLength={1} className="ln" />
    </g>
  );
}

/** A person, drawn as a pawn: the people the work is redesigned around. */
export function Pawn({ x, y, z = 0, r = 8, h = 24, accent }: { x: number; y: number; z?: number; r?: number; h?: number; accent?: boolean }) {
  const [cx, cy] = pt(x, y, z);
  const rx = r2(r * RX);
  const ry = r2(r * RY);
  const neck = r2(r * 0.42);
  const head = r2(r * 0.78);
  const body = `M${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}L${cx + neck} ${cy - h}L${cx - neck} ${cy - h}Z`;
  const fill = accent ? "f-accent-soft" : "f-top";
  return (
    <g>
      <path d={body} className={`face ${fill}`} />
      <path d={body} pathLength={1} className="ln" />
      <circle cx={cx} cy={r2(cy - h - head * 0.72)} r={head} className={`face ${fill}`} />
      <circle cx={cx} cy={r2(cy - h - head * 0.72)} r={head} pathLength={1} className="ln" />
    </g>
  );
}

/**
 * An arch standing across the x axis: the pivot. Its curve echoes the logo.
 * `y` is the back face, `d` the depth toward the viewer.
 */
export function Arch({
  xc,
  y,
  d,
  R,
  ri,
  leg = 0,
  z = 0,
  accent,
  part = "all",
}: {
  xc: number;
  y: number;
  d: number;
  R: number;
  ri: number;
  leg?: number;
  z?: number;
  accent?: boolean;
  /**
   * Draw in two passes when something travels through the arch:
   * "back" (the inner wall) before the traveller, "front" (outer surface
   * and front face) after it, so the traveller passes underneath.
   */
  part?: "all" | "back" | "front";
}) {
  const N = 28;
  const arc = (radius: number, yy: number): V3[] => {
    const out: V3[] = [[xc - radius, yy, z]];
    for (let i = 0; i <= N; i++) {
      const t = Math.PI - (Math.PI * i) / N;
      out.push([xc + radius * Math.cos(t), yy, z + leg + radius * Math.sin(t)]);
    }
    out.push([xc + radius, yy, z]);
    return out;
  };
  const front = y + d;
  const outerF = arc(R, front);
  const outerB = arc(R, y);
  const innerF = arc(ri, front);
  const innerB = arc(ri, y);
  return (
    <g>
      {part !== "front" && <Face tone="right" d={poly([...innerF, ...innerB.slice().reverse()])} />}
      {part !== "back" && (
        <>
          <Face tone="right" d={poly([...outerF, ...outerB.slice().reverse()])} />
          <Face tone={accent ? "accent-soft" : "top"} d={poly([...outerF, ...innerF.slice().reverse()])} />
        </>
      )}
    </g>
  );
}

/** SVG wrapper. `ox`/`oy` place the world origin inside the viewBox. */
export function Iso({
  viewBox,
  ox,
  oy,
  children,
  className = "",
  draw = true,
  title,
  strokeWidth,
}: {
  viewBox: string;
  ox: number;
  oy: number;
  children: ReactNode;
  className?: string;
  draw?: boolean;
  title?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox={viewBox}
      className={`iso ${className}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      style={strokeWidth ? ({ "--iso-sw": strokeWidth } as React.CSSProperties) : undefined}
      {...(draw ? { "data-iso-draw": "" } : {})}
    >
      <g transform={`translate(${ox} ${oy})`}>{children}</g>
    </svg>
  );
}
