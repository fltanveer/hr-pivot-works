/**
 * Content and imagery for the v4 (Apple-style) design at /v4.
 * Copy is reused from site.ts / services.ts; the few page passages below are copied from
 * the classic pages so every design says the same thing.
 * Every image in /public/v4 was generated locally with ComfyUI (workflow 04, Krea 2 Turbo, no LoRA).
 */

export const V4 = "/v4";

/** Prefix an internal path with /v4. Legal pages stay on the shared classic routes. */
const SHARED = ["/privacy-policy", "/terms-and-conditions", "/disclaimer", "/cookies"];
export function v4(path: string) {
  if (/^(https?:|mailto:|tel:|#)/.test(path) || SHARED.some((p) => path.startsWith(p))) return path;
  return path === "/" ? V4 : `${V4}${path}`;
}

export interface V4Image {
  src: string;
  alt: string;
  w: number;
  h: number;
}

const img = (name: string, w: number, h: number, alt: string): V4Image => ({ src: `/v4/${name}.webp`, w, h, alt });

export const IMG = {
  hero: img("hero", 1344, 768, "A bright, empty office with an oak table and two chairs facing each other by tall windows"),
  key: img("key", 1344, 768, "A single brass key on a white surface"),
  cups: img("cups", 1216, 832, "Two white ceramic cups facing each other on a pale oak table"),
  notebook: img("notebook", 1216, 832, "An open blank notebook with a pencil resting across it"),
  thread: img("thread", 896, 1120, "A spool of teal thread with a loose strand curving across a white surface"),
  listen: img("listen-navy", 896, 1120, "A woman in profile, listening attentively, softly lit against deep navy"),
  compass: img("compass-navy", 896, 1120, "An open brass pocket compass against deep navy"),
  hands: img("hands", 1344, 768, "Two hands meeting in a handshake"),
  globe: img("globe", 896, 1120, "A small white desk globe"),
  team: img("team", 1344, 768, "A small team talking around a white table in a bright studio office"),
  laptop: img("laptop", 1216, 832, "An open laptop beside a neat stack of printed pages on a white desk"),
  door: img("door", 896, 1120, "A tall white door standing slightly open with daylight spilling through"),
  chair: img("chair", 896, 1120, "A single leather lounge chair in an empty bright room"),
} as const;

export const SERVICE_IMG: Record<string, V4Image> = {
  "listening-and-workforce-insight": IMG.cups,
  "ai-and-workflow-transformation": IMG.laptop,
  "business-and-leadership-advisory": IMG.chair,
  "people-and-workforce-advisory": IMG.team,
  "leadership-coaching-and-organizational-change": IMG.door,
  "business-ownership-investment-and-transition-advisory": IMG.key,
  "immigration-and-global-workforce-advisory": IMG.globe,
};

export const FOCUS_IMG = [IMG.cups, IMG.thread, IMG.key];
export const STEP_IMG = [IMG.cups, IMG.notebook, IMG.thread, IMG.door, IMG.hands, IMG.compass];

/** From the classic About page. */
export const ABOUT_INTRO = [
  "I grew up in New Zealand and have built a global career working with companies in Boston, New York, London, Europe, Hong Kong, China, Australia and Canada. For more than 25 years, I’ve partnered with founder-led, family-owned and investor-backed companies at the moments that matter most.",
  "I’ve guided founders, CEOs, business owners and boards through their toughest people decisions: rapid growth, mergers, restructuring, leadership conflict and turnarounds. Today, I lead them through the biggest shift yet: responsible AI workforce transformation.",
];

export const ABOUT_STORY = [
  {
    title: "Why the human side of business matters",
    paragraphs: [
      "After more than 25 years navigating mergers, restructurings, leadership transitions, and organizational change, I’ve learned that even the best business strategy can fail when the human side is overlooked.",
      "I’ve always said the three most important things during corporate change are communication, communication, and communication. Yet, in my experience, it’s often the one thing organizations don’t do particularly well.",
      "Leadership may spend months planning a change, but employees are often hearing about it for the first time. Uncertainty creates fear, rumors spread, and trust can quickly disappear.",
      "People want to understand what’s happening, how it affects them, and whether their voices matter. They deserve honesty, respect, and the opportunity to be heard.",
      "As AI reshapes the workplace, this becomes even more important. We need to understand the people doing the work before we start redesigning their jobs or introducing technology.",
    ],
  },
  {
    title: "My approach starts with listening, not technology",
    paragraphs: [
      "Before anyone talks about tools, I find out what your people actually do every day. Which work is repetitive? What drains their time? Where are they capable of more?",
      "Then we redesign roles so AI takes the tedious tasks and your people do the work that needs judgment, relationships and creativity. Done well, this makes the business work better. It also builds a stronger culture, because people feel heard, grow in their roles and become more engaged.",
    ],
  },
  {
    title: "How it’s communicated matters most",
    paragraphs: [
      "When AI comes up, employees hear one question: “Is my job safe?” I help leaders have that conversation honestly and with care, so people feel safe, listened to and part of what’s next instead of afraid of it.",
      "I believe technology should support better decisions, not replace experienced judgment or human understanding.",
    ],
  },
];

/** From the classic How I Work page. */
export const HOW_INTRO =
  "Every business is different. Some owners come to me with a specific problem. Others know something isn’t working but aren’t quite sure where to begin.";
export const HOW_FLEX = [
  "My approach is flexible. You don’t need to go through all six steps or commit to a lengthy engagement.",
  "One challenge or a bigger project. I’m here to help you move forward.",
];

/** From the classic Who I Work With page. */
export const WHO_INTRO =
  "I work alongside founders, CEOs, business owners, family enterprises, investors, and executive teams navigating growth, leadership challenges, organizational change, and complex workforce decisions.";

/** From the classic Partners & Advisors page. */
export const PARTNERS_INTRO =
  "When you work with HR Pivot Works, you work directly with me. When your business needs technology expertise, I bring in specialists I know and trust, people who share my belief that technology should serve your people, not the other way around.";

/** From the classic Contact page. */
export const CONTACT_INTRO =
  "You don’t need to have all the answers. Sometimes an experienced, independent perspective is the best place to begin.";

/** How every engagement is arranged. From the site's own answers on working together and cost. */
export const FACTS = [
  { term: "Who it’s for", detail: "Founders, CEOs, business owners and boards" },
  { term: "How it starts", detail: "A complimentary, confidential conversation" },
  { term: "How it’s arranged", detail: "Hourly, project-based or retainer" },
  { term: "Who you work with", detail: "Prue, directly. One point of contact" },
];
