/**
 * The first homepage copy, which the v2 to v5 designs were built around.
 * The classic site has since moved to Prue's revised copy in site.ts; these
 * designs keep the wording they were laid out for until one is chosen.
 */
export const HERO = {
  eyebrow: "Leadership, people & AI workforce advisory",
  // One italic phrase per headline, per the brand kit.
  h1: ["AI won’t transform your business.", "Your people will."],
  standfirst: "Listen first. Redesign the work. Lead your people through change.",
  body: "Most CEOs I talk to know AI will change their workforce. What they don’t know is where to start, or how to talk about it so their people don’t panic. That’s where I come in.",
  proof: "25+ years working with founders, CEOs and boards",
} as const;

export const NUMBERS = [
  { value: "25+", unit: "years", label: "working with founders, CEOs and boards" },
  { value: "6", unit: "steps", label: "from Listen to Sustain, used as needed" },
  { value: "5–200", unit: "employees", label: "small and growing businesses" },
  { value: "30", unit: "minutes", label: "complimentary first conversation" },
];

export const FOCUS_AREAS = [
  {
    image: "/images/conversation.webp",
    title: "Leadership & people challenges",
    body: "Conflict between leaders, a struggling executive, a difficult termination. Experienced, independent advice for the decisions you can’t afford to get wrong.",
    href: "/services/people-and-workforce-advisory",
    link: "People & workforce advisory",
  },
  {
    image: "/images/thread.webp",
    title: "Workforce transformation & AI",
    body: "Start with the work, not the technology. Find the repetitive tasks first, then introduce AI that fits how your business actually runs.",
    href: "/services/ai-and-workflow-transformation",
    link: "AI & workflow transformation",
  },
  {
    image: "/images/keys.webp",
    title: "Organizational change & growth",
    body: "Growth, investment, a merger or succession. Practical support through the people decisions that affect performance and value.",
    href: "/services/business-ownership-investment-and-transition-advisory",
    link: "Ownership & transition advisory",
  },
];
