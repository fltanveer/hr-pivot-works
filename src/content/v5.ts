/**
 * Content and imagery for the v5 ("Proof-led") design at /v5.
 * Copy comes from site.ts, services.ts and the classic pages (via v2.ts).
 * Every image in /public/v5 was generated locally with ComfyUI (workflow 04, Krea 2 Turbo, LoRA off).
 * People photos in /public/people are the real people named on the site.
 */
import { PEOPLE, TESTIMONIALS } from "./site";

export const V5 = "/v5";

const SHARED = ["/privacy-policy", "/terms-and-conditions", "/disclaimer", "/cookies"];
/** Prefix an internal path with /v5. Legal pages stay on the shared classic routes. */
export function v5(path: string) {
  if (/^(https?:|mailto:|tel:|#)/.test(path) || SHARED.some((p) => path.startsWith(p))) return path;
  return path === "/" ? V5 : `${V5}${path}`;
}

export interface V5Image {
  src: string;
  alt: string;
  w: number;
  h: number;
}

const img = (name: string, w: number, h: number, alt: string): V5Image => ({ src: `/v5/${name}.webp`, w, h, alt });

export const IMG = {
  hero: img("hero", 1344, 768, "A small team reviewing printed charts together around a table"),
  listen: img("listen", 896, 1120, "A woman listening closely to a younger colleague across a small table"),
  workshop: img("workshop", 1216, 832, "A facilitator beside a wall of sticky notes while colleagues discuss"),
  founder: img("founder", 896, 1120, "A leader listening thoughtfully during a team meeting"),
  family: img("family", 1216, 832, "Two colleagues talking in a bright office"),
  board: img("board", 1216, 832, "Colleagues gathered around a laptop, one explaining"),
  learning: img("learning", 896, 1120, "A young employee learning a new tool while a colleague explains"),
  walk: img("walk", 1344, 768, "Two colleagues walking and talking along a bright office corridor"),
  team: img("team", 896, 1120, "A team laughing together during a stand-up meeting"),
  desk: img("desk", 1216, 832, "An oak desk with a notebook, a teal mug and a laptop showing a chart"),
} as const;

export const SERVICE_IMG: Record<string, V5Image> = {
  "listening-and-workforce-insight": IMG.listen,
  "ai-and-workflow-transformation": IMG.learning,
  "business-and-leadership-advisory": IMG.founder,
  "people-and-workforce-advisory": IMG.team,
  "leadership-coaching-and-organizational-change": IMG.walk,
  "business-ownership-investment-and-transition-advisory": IMG.family,
  "immigration-and-global-workforce-advisory": IMG.board,
};

export const FOCUS_IMG = [IMG.listen, IMG.workshop, IMG.family];
export const AUDIENCE_IMG = [IMG.founder, IMG.family, IMG.board];
export const STEP_IMG = [IMG.listen, IMG.desk, IMG.workshop, IMG.walk, IMG.learning, IMG.team];

/** Brand shape colours from the logo palette: decorative only. */
export const BRAND_SHAPES = ["#0396a8", "#aaebed", "#3e95cb", "#9772cc", "#7dccda", "#c7daf0", "#51b1c1"];

/**
 * Testimonials labelled by the situation each one describes, so readers can find their own case.
 * The labels restate what each quote says; nothing is added.
 */
export const STORY_LABEL: Record<string, string> = {
  [TESTIMONIALS[0].name]: "Recruiting · HR leadership · AI",
  [TESTIMONIALS[1].name]: "Interim HR · rapid growth",
  [TESTIMONIALS[2].name]: "Recruiting · HR advice",
};

/**
 * People the site names, for the closing portrait ring. John McCray is left out on purpose:
 * the site holds his testimonial in memory, so his photo doesn't belong in a sales CTA.
 */
export const RING = [
  ...PEOPLE.map((p) => ({ name: p.name, photo: p.photo })),
  ...TESTIMONIALS.filter((t) => t.photo && t.name !== "John McCray" && !PEOPLE.some((p) => p.photo === t.photo)).map((t) => ({
    name: t.name,
    photo: t.photo!,
  })),
];
