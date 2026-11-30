export interface Service {
  slug: string;
  name: string;
  short: string;
  /** Meta description, 150 characters or fewer where possible. */
  description: string;
  tagline: string;
  /** Body copy from hrpivotworks.com. */
  paragraphs: string[];
  /** "How I help" points. Only where the live site lists them. */
  points?: string[];
  /** Which of the six steps matter most for this service (indexes into STEPS). */
  steps: number[];
  /** Indexes into FAQ that answer the usual objections for this service. */
  faq: number[];
  image: { src: string; alt: string };
}

export const SERVICES: Service[] = [
  {
    slug: "listening-and-workforce-insight",
    name: "Listening & Workforce Insight",
    short: "Understand what’s really happening inside your business.",
    description:
      "Confidential employee conversations and workflow assessments that show founders and CEOs what is really happening inside the business.",
    tagline: "Understand what’s really happening inside your business.",
    paragraphs: [
      "I hold confidential conversations with your employees to learn what they actually do, what slows them down and where they’re ready to grow.",
      "Together with workflow assessments and business insight, this uncovers inefficiencies, hidden risks and opportunities, and shows your people their voices matter.",
    ],
    points: [
      "Confidential conversations with leaders and employees",
      "Workflow assessments of how work actually gets done",
      "Duplicated effort, inefficient processes and communication gaps brought to the surface",
      "Overlooked talent and people ready to grow",
    ],
    steps: [0, 1],
    faq: [1, 6],
    image: { src: "/images/notebook.webp", alt: "An open notebook and a teal pencil on a desk beside a cup of tea" },
  },
  {
    slug: "ai-and-workflow-transformation",
    name: "AI & Workflow Transformation",
    short: "Make technology work for your business and your people.",
    description:
      "Responsible AI adoption that starts by listening to employees, then introduces practical AI and automation that fits how your business works.",
    tagline: "Make technology work for your business and your people.",
    paragraphs: [
      "I start by listening to your employees to find the repetitive work and where people are ready to grow. Then I bring in trusted technology specialists, and together we introduce practical AI and automation that fits how your business actually works.",
      "You have one point of contact throughout, and I make sure the change is communicated so people feel safe, engaged and part of what’s next.",
    ],
    points: [
      "Start with the work, not the technology",
      "Identify repetitive tasks and inefficient workflows before investing",
      "Trusted technology specialists, one point of contact",
      "Change communicated so people hear it from you first",
    ],
    steps: [0, 2, 3],
    faq: [3, 4],
    image: { src: "/images/thread.webp", alt: "A spool of teal thread with a loose strand uncoiling across a pale surface" },
  },
  {
    slug: "business-and-leadership-advisory",
    name: "Business & Leadership Advisory",
    short: "An independent sounding board when decisions get complicated.",
    description:
      "An independent, confidential sounding board for owners and CEOs facing complicated business and leadership decisions.",
    tagline: "An independent sounding board when decisions get complicated.",
    paragraphs: [
      "I help owners and CEOs navigate business challenges, resolve difficult situations, strengthen leadership teams, and turn decisions into action.",
      "Sometimes a business needs a transformation. Sometimes it needs a difficult conversation. And sometimes a founder simply needs someone independent who understands the business and will tell them what they need to hear.",
    ],
    steps: [1, 4],
    faq: [0, 7],
    image: { src: "/images/conversation.webp", alt: "Two navy armchairs angled toward each other beside a small table with two cups" },
  },
  {
    slug: "people-and-workforce-advisory",
    name: "People & Workforce Advisory",
    short: "Experienced help with the people decisions that matter.",
    description:
      "Hiring and workforce planning, restructuring, sensitive employee situations, conflict resolution and fractional Chief People Officer support.",
    tagline: "Get experienced help with the people decisions that matter.",
    paragraphs: [
      "Hiring and workforce planning, restructuring, sensitive employee situations, conflict resolution, and fractional or interim Chief People Officer support.",
      "I also help you communicate change honestly, so people hear it from you first.",
    ],
    points: [
      "Hiring and workforce planning",
      "Restructuring",
      "Sensitive employee situations and conflict resolution",
      "Fractional or interim Chief People Officer support",
    ],
    steps: [0, 3, 4],
    faq: [2, 5],
    image: { src: "/images/desk-window.webp", alt: "Two cups and an open notebook on a window sill" },
  },
  {
    slug: "leadership-coaching-and-organizational-change",
    name: "Leadership Coaching & Organizational Change",
    short: "More effective leaders, and teams that work better together.",
    description:
      "Practical leadership coaching, leadership development and organizational design for leaders guiding teams through growth and change.",
    tagline: "I help leaders become more effective and teams work better together.",
    paragraphs: [
      "I provide practical coaching, leadership development, organizational design, and hands-on support through growth, transitions, and change, including how to listen to your people and communicate through change.",
    ],
    points: [
      "Practical coaching",
      "Leadership development",
      "Organizational design",
      "Hands-on support through growth, transitions and change",
    ],
    steps: [3, 5],
    faq: [2, 6],
    image: { src: "/images/door.webp", alt: "A door standing slightly ajar with a band of light falling through" },
  },
  {
    slug: "business-ownership-investment-and-transition-advisory",
    name: "Business Ownership, Investment & Transition Advisory",
    short: "Founders, investors, family enterprises, PE/VC-backed companies, M&A and succession.",
    description:
      "Experienced support when ownership, investment or leadership changes, with confidential employee listening and clear communication through the transition.",
    tagline: "Experienced support when business ownership, investments, or leadership changes.",
    paragraphs: [
      "With more than 25 years working alongside founders, CEOs, boards, angel investors, private equity and venture-backed businesses, I understand the challenges that come with growth, investment, mergers, and business transitions.",
      "I help owners, investors, and leadership teams navigate organizational restructuring, executive transitions, workforce decisions, and the people challenges that can affect business performance and value.",
      "From preparing for change to implementing difficult decisions, I bring independent judgment, discretion, and practical, hands-on support.",
    ],
    points: [
      "Leadership and organizational assessments",
      "Pre- and post-investment workforce planning",
      "Mergers, acquisitions, and organizational integration",
      "Business succession and executive transitions",
      "Restructuring and workforce realignment",
      "Confidential support for owners, boards, and investors",
      "Confidential employee listening before and after investment, mergers or transitions",
      "Communication planning so employees hear about change clearly, and from leadership first",
    ],
    steps: [0, 1, 3],
    faq: [0, 7],
    image: { src: "/images/keys.webp", alt: "Two brass keys lying side by side on navy linen" },
  },
  {
    slug: "immigration-and-global-workforce-advisory",
    name: "Immigration & Global Workforce Advisory",
    short: "Navigate employment and international workforce challenges with confidence.",
    description:
      "A strategic and ethical approach to immigration and global workforce, with practical guidance for CEOs managing international talent.",
    tagline: "A strategic and ethical imperative for CEOs.",
    paragraphs: [
      "Understanding immigration issues is not only a legal requirement for CEOs but also a strategic and ethical imperative that can significantly enhance your organization’s strength and resilience.",
      "It is essential for CEOs to comprehend the various types of immigration statuses, such as work visas, permanent residency, DACA, refugees, and undocumented workers, to ensure compliance, uphold ethical standards, and demonstrate effective leadership.",
      "We support workforce compliance, employment practices, global team coordination, and immigration-related business planning, working alongside qualified legal specialists when needed. HR Pivot Works is well-connected with leading local immigration attorneys to support your needs.",
      "The aim is the most favorable outcome for employee immigration concerns, benefiting your business through improved talent retention, and minimized legal and reputational risks.",
    ],
    points: [
      "Workforce compliance and employment practices",
      "Global team coordination",
      "Immigration-related business planning",
      "Collaboration with qualified immigration attorneys",
    ],
    steps: [1, 4],
    faq: [0, 5],
    image: { src: "/images/globe.webp", alt: "A small desk globe beside a window" },
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
