/**
 * Content and imagery for the v3 ("Luminous") design at /v3.
 * Copy comes from site.ts, services.ts and the classic pages (via v2.ts).
 * Every image in /public/v3 was generated locally with ComfyUI (workflow 04, Krea 2 Turbo, LoRA off), lit in brand navy and teal.
 */

export const V3 = "/v3";

const SHARED = ["/privacy-policy", "/terms-and-conditions", "/disclaimer", "/cookies"];
/** Prefix an internal path with /v3. Legal pages stay on the shared classic routes. */
export function v3(path: string) {
  if (/^(https?:|mailto:|tel:|#)/.test(path) || SHARED.some((p) => path.startsWith(p))) return path;
  return path === "/" ? V3 : `${V3}${path}`;
}

export interface V3Image {
  src: string;
  alt: string;
  w: number;
  h: number;
}

const img = (name: string, w: number, h: number, alt: string): V3Image => ({ src: `/v3/${name}-teal.webp`, w, h, alt });

export const IMG = {
  hero: img("hero", 1344, 768, "Two armchairs facing each other beside a small table, a city at blue hour beyond the windows"),
  listen: img("listen", 896, 1120, "A woman listening intently across a small table in cool window light"),
  notes: img("notes", 1216, 832, "An open notebook of handwritten notes beside a teal cup in daylight"),
  window: img("window", 832, 1216, "A man at a tall window at blue hour, looking over the city"),
  team: img("team", 1344, 768, "Three colleagues in conversation around a low table at dusk"),
  hands: img("hands", 1216, 832, "Two hands meeting in a handshake against deep navy"),
  door: img("door", 832, 1216, "A glass door opening onto a bright corridor, daylight across the floor"),
  path: img("path", 1344, 768, "A figure walking along a waterfront promenade at blue hour"),
  desk: img("desk", 896, 1120, "A laptop glowing beside printed pages and reading glasses in a navy room"),
  mentor: img("mentor", 1216, 832, "A mentor and a young colleague reviewing a printed plan by a window at dusk"),
  keys: img("keys", 896, 1120, "A ring of brass keys on deep navy linen with teal bokeh"),
  horizon: img("horizon", 1344, 768, "A calm coastline at blue hour, a lit pier reaching into still water"),
} as const;

export const SERVICE_IMG: Record<string, V3Image> = {
  "listening-and-workforce-insight": IMG.listen,
  "ai-and-workflow-transformation": IMG.desk,
  "business-and-leadership-advisory": IMG.window,
  "people-and-workforce-advisory": IMG.team,
  "leadership-coaching-and-organizational-change": IMG.mentor,
  "business-ownership-investment-and-transition-advisory": IMG.keys,
  "immigration-and-global-workforce-advisory": IMG.horizon,
};

/** One image per step, Listen to Sustain. */
export const STEP_IMG = [IMG.listen, IMG.notes, IMG.desk, IMG.team, IMG.hands, IMG.path];
export const FOCUS_IMG = [IMG.listen, IMG.desk, IMG.keys];
export const AUDIENCE_IMG = [IMG.window, IMG.mentor, IMG.hands];

/** What listening surfaces. From the FAQ answer on understanding what's really happening. */
export const SURFACED = ["Duplicated effort", "Inefficient processes", "Overlooked talent", "Communication gaps"];
