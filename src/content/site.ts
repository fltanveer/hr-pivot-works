/**
 * Site-wide facts for HR Pivot Works.
 * Copy is taken from hrpivotworks.com (captured 30 Nov 2026). Nothing here is invented.
 */

export const SITE = {
  name: "HR Pivot Works",
  legalName: "Prudence Sinclair, LLC d/b/a HR Pivot Works",
  descriptor: "Strategic Business, Leadership & Workforce Advisory",
  url: "https://hrpivotworks.com",
  founder: "Prudence “Prue” Sinclair",
  founderShort: "Prue Sinclair",
  email: "prue@hrpivotworks.com",
  calendly: "https://calendly.com/prudence-prudencesinclair/30min",
  linkedin: "https://www.linkedin.com/in/prudencesinclair",
  x: "https://x.com/SinclairPr64047",
  /** Shown wherever the site gives an address. The mailing address is only in the legal pages. */
  locations: "Boston MA - New York - Florida",
  areas: ["Boston", "New York", "Florida"],
  description:
    "Prue Sinclair advises founders and CEOs in Boston, New York and Florida on AI, leadership and workforce change, starting with the people who do the work.",
} as const;

export const CTA = {
  full: "Book a complimentary, confidential conversation",
  short: "Book a conversation",
  note: "30 minutes. Complimentary and confidential.",
} as const;

export const NAV = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/how-i-work", label: "How I Work" },
  { href: "/partners-and-advisors", label: "Partners & Advisors" },
  { href: "/insights", label: "From the Field" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_NAV = [
  {
    title: "Advisory",
    links: [
      { href: "/services", label: "Services" },
      { href: "/how-i-work", label: "How I work" },
      { href: "/who-i-work-with", label: "Who I work with" },
      { href: "/partners-and-advisors", label: "Partners & advisors" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "About Prue" },
      { href: "/testimonials", label: "Testimonials" },
      { href: "/insights", label: "From the Field" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy policy" },
      { href: "/terms-and-conditions", label: "Terms & conditions" },
      { href: "/disclaimer", label: "Disclaimer" },
      { href: "/cookies", label: "Cookies" },
    ],
  },
] as const;

/**
 * Homepage copy: "HR Pivot Works homepage: draft copy v1" (Prue Sinclair, 7 Dec 2026)
 * and "FAQ - The Challenge". Wording is hers; only punctuation is normalised.
 */
export const HERO = {
  eyebrow: "AI strategy and people advisory for founder-led businesses",
  // The second part is the one highlighted phrase.
  h1: ["Doing nothing about AI", "is now the riskier choice."],
  body: "Your team is already using AI, with or without a plan. We help founders and CEOs roll it out on purpose: find where it pays off, decide what happens to the roles it changes, and protect your data, your culture and your margins along the way.",
  cta: "Book a confidential 30-minute call",
  secondary: "See the three paths",
  trust: [
    "Independent advisor",
    "Former Chief People Officer and operations leader",
    "25+ years with founders, boards and VC/PE-backed companies",
  ],
} as const;

/** The figures the site itself states. Nothing here is estimated. */
export const NUMBERS: { value: string; unit: string; label: string }[] = [
  { value: "25+", unit: "years", label: "working with founders, CEOs and boards" },
  { value: "6", unit: "steps", label: "from Listen to Sustain, used as needed" },
  // "Up to 200": the cap is carried by the label, so every figure leads with its number.
  { value: "200", unit: "employees", label: "or fewer, with $1M\u2060–\u2060$50M revenue" },
  { value: "30", unit: "minutes", label: "complimentary first conversation" },
];

export const COST_OF_WAITING = {
  title: ["What “wait and see” is", "already costing you"],
  items: [
    {
      lead: "Your data is leaving the building.",
      body: "Staff are pasting client, financial and employee information into free AI tools you never approved.",
    },
    {
      lead: "Competitors are getting the same work done in fewer hours.",
      body: "The efficiency gap widens every quarter.",
    },
    {
      lead: "The people decisions get harder, not easier.",
      body: "Roles drift, good people get anxious, and the choices you eventually face are messier and more expensive.",
    },
  ],
  bridge: ["A structured AI rollout costs less than an unmanaged one.", "Here’s how we help."],
} as const;

export const PATHS: {
  letter: string;
  name: string;
  title: string;
  body: string;
  points: string[];
  bestFor?: string;
  cta: string;
  image: string;
}[] = [
  {
    letter: "A",
    name: "AI Workplace Assessment",
    title: "See exactly where AI pays off in your business.",
    body: "We analyze every role and workflow in your business, then hand you a clear, costed plan: where AI fits, what it saves, and what it means for your people.",
    points: [
      "Role-by-role AI opportunity analysis",
      "People risk analysis and leadership readout",
      "A plan to redeploy the capacity you free up",
    ],
    cta: "Book an assessment call",
    image: "/images/notebook.webp",
  },
  {
    letter: "B",
    name: "Culture Preservation",
    title: "Adopt AI and keep your team.",
    body: "For founders who want the efficiency gains without layoffs. We restructure roles, retrain and redeploy people into the work that grows the business, so you keep the productivity gains and the knowledge, loyalty and trust you’ve built.",
    points: [
      "Role redesign and restructuring",
      "Redeployment and upskilling plans",
      "Change communication that keeps people engaged",
    ],
    bestFor: "Businesses where the team and culture are the competitive edge.",
    cta: "Explore this path",
    image: "/images/round-table.webp",
  },
  {
    letter: "C",
    name: "Workforce Transition",
    title: "When roles must change, handle it right.",
    body: "Sometimes AI means fewer roles. We help you make those decisions carefully and carry them out professionally: what to say, when, and to whom, how to reduce legal and reputational risk, and how to keep the people you can’t afford to lose.",
    points: [
      "Controlled messaging and timing",
      "Legal, compliance and reputational risk reduction",
      "Retention plans for key talent",
    ],
    bestFor: "Founders who know changes are coming and want them done well.",
    cta: "Talk it through confidentially",
    image: "/images/door.webp",
  },
];

export const DATA_PROTECTION = {
  eyebrow: "Built into every path: AI use and data protection",
  title: ["End the AI Wild West", "in your business."],
  body: "In most small businesses, AI use is already happening in the shadows. We set clear AI use policies, approved tools and practical guardrails, so adoption becomes an advantage instead of a compliance or data-breach risk.",
} as const;

export const WHY = {
  eyebrow: "Why HR Pivot Works",
  title: ["An independent outside advisor,", "not another layer of HR."],
  body: [
    "Prue brings Chief People Officer and operations experience across startups, scale-ups, PE portfolio companies and turnarounds. She understands headcount as a P&L line and people as the business.",
    "Because we sit outside your organization, employees speak candidly and you get an honest read. Our AI assessment technology then turns that read into hard numbers.",
  ],
} as const;

export const WHO = "Founders, owners and CEOs of businesses with up to 200 employees and $1M to $50M in annual revenue, usually without an in-house HR team or with a small one, who know AI matters and want to get it right the first time.";

export const CHALLENGES = [
  { q: "I don’t know where to start.", a: "Get a practical AI roadmap designed around your business, not someone else’s." },
  { q: "My employees are afraid of AI.", a: "Turn uncertainty into confidence and help your people become part of the transformation." },
  {
    q: "My competitors are adopting AI.",
    a: "Identify opportunities to improve productivity and stay competitive without making expensive mistakes.",
  },
  {
    q: "I don’t know what jobs AI will replace.",
    a: "Understand how AI will change roles and responsibilities before making workforce decisions.",
  },
  {
    q: "I can’t afford a massive AI initiative.",
    a: "Start small, identify high-value opportunities, and build a plan that fits your resources.",
  },
  { q: "I don’t want to lose good employees.", a: "Retain valuable talent by helping employees evolve alongside the technology." },
  {
    q: "My employees are already using AI.",
    a: "Establish sensible guidelines and help your workforce use AI safely and effectively.",
  },
];

export const STEPS = [
  {
    name: "Listen",
    spot: "listen" as const,
    body: "Speak confidentially with leaders and employees to understand how work really gets done, what slows people down and where they’re ready to grow.",
  },
  {
    name: "Assess",
    spot: "assess" as const,
    body: "Understand the business, its challenges, priorities, risks and opportunities.",
  },
  {
    name: "Redesign",
    spot: "workflow" as const,
    body: "Improve workflows, strengthen teams, develop capabilities, and use AI or automation where it makes sense, working with trusted technology specialists.",
  },
  {
    name: "Lead the Change",
    spot: "lead" as const,
    body: "Lead your people through change. Communicate honestly and with care, give people the chance to learn new skills and grow into new roles, and make sure everyone is treated with respect.",
  },
  {
    name: "Implement",
    spot: "implement" as const,
    body: "Work alongside leadership to put practical solutions in place. I don’t just hand over recommendations.",
  },
  {
    name: "Sustain",
    spot: "growth" as const,
    body: "Help leaders measure progress, address new challenges, keep listening to their people and keep improvements working.",
  },
];

export const AUDIENCES = [
  {
    title: "Founders & business owners",
    body: "You built the business. Now it has outgrown the way it was run, and the decisions that once felt simple no longer are.",
  },
  {
    title: "Family offices & family-owned businesses",
    body: "Business succession, executive transitions and workforce decisions, with confidential support for owners and boards.",
  },
  {
    title: "Private equity & venture capital",
    body: "Workforce and leadership insight before and after investment, through mergers, integration and restructuring.",
  },
];

export const CREDENTIALS = [
  "MIT Sloan Executive Education",
  "Australian Human Resource Institute certification",
  "Business Administration, Universal College of Learning, New Zealand",
  "25+ years across Boston, New York and London",
];

export const HOW_I_HELP = [
  "AI workforce transformation and readiness",
  "Leadership challenges and conflict resolution",
  "Organizational development and workforce strategy",
  "Mergers, restructuring and change",
  "Fractional or interim Chief People Officer leadership",
];

export interface Testimonial {
  photo?: string;
  name: string;
  role: string;
  short: string;
  full: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    photo: "/people/marc-krellenstein.webp",
    name: "Marc Krellenstein",
    role: "Founder, Northern Light Technology, where he hired Prue",
    short:
      "I continue to be impressed by her ability to analyze corporate environments and identify the most pressing issues, as well as understanding the ongoing AI transformation and how to apply it. She can be counted on to accurately assess HR and other problems and provide insight and tools for solving them.",
    full: "Prudence cold-called me for a job at Northern Light 20+ years ago. She seemed smart, confident, ambitious and driven . . . so we hired her. She proved to be all of those things and more, including a very successful recruiter and HR Director. I continue to be impressed by her ability to analyze corporate environments and identify the most pressing issues, as well as understanding the ongoing AI transformation and how to apply it. She can be counted on to accurately assess HR and other problems and provide insight and tools for solving them.",
  },
  {
    photo: "/people/john-mccray.webp",
    name: "John McCray",
    role: "Co-Founder, Charlottesville Angel Network. Prue reported to John at Molecular Insight Pharmaceuticals.",
    short:
      "The situation was stressful and very fluid. Prudence was able to focus on the necessary priorities and bring order at this stressful time. She was tenacious in her pursuit of creative HR solutions and built a great team to support her.",
    full: "Prudence was Interim HR Consultant and worked directly for me at Molecular Insight Pharmaceuticals. During this time the company was growing rapidly in all areas. The situation was stressful and very fluid. Prudence was able to focus on the necessary priorities and bring order at this stressful time. She was tenacious in her pursuit of creative HR solutions and built a great team to support her. As a result she was given ever-widening responsibilities that included heading up our HR department, compensation analysis and HR performance management systems.",
  },
  {
    photo: "/people/catherine-forster-connolly.webp",
    name: "Catherine Forster Connolly",
    role: "Director/Owner, Merida Studio; formerly ran Pyramid Research",
    short:
      "She helped us with recruiting in a very challenging market and we hired many excellent people. She also advised me on HR issues and was excellent to work with.",
    full: "I worked with Prue while I ran a market research company, Pyramid Research and she was excellent. She helped us with recruiting in a very challenging market and we hired many excellent people. She also advised me on HR issues and was excellent to work with.",
  },
];

export const IN_MEMORY = {
  title: "In loving memory of John E. McCray",
  paragraphs: [
    "John E. McCray, former Chief Operating Officer of Molecular Insight Pharmaceuticals, was one of the most brilliant and inspiring leaders I have ever had the privilege of working with.",
    "I reported to John over 15 years ago, not long after arriving in the United States. He saw potential in me that I had yet to recognize in myself. Through his encouragement, wisdom, and extraordinary leadership, he helped build my confidence and shape the professional I am today.",
    "John taught me lessons that went far beyond business. His belief in me was a gift I have carried throughout my career.",
    "Sadly, we lost John to cancer, but his influence remains with me. I will always be grateful for his mentorship, his kindness, and the confidence he gave me.",
    "John always wore a bow tie. I still miss those bow ties. More than anything, I miss the wonderful man who wore them.",
  ],
  signoff: "With love and gratitude, Prue",
};

export const FAQ = [
  {
    q: "What exactly does HR Pivot Works do?",
    a: [
      "We help business owners, founders, and CEOs navigate difficult decisions, solve leadership and employee problems, and find better ways to run their businesses.",
      "Sometimes we’re a confidential sounding board. Other times, we’re helping resolve a difficult situation, strengthen a leadership team, redesign how work gets done, or introduce technology that makes a real difference.",
      "We bring experienced judgment, practical solutions, and hands-on support. We’re not here to produce lengthy reports and walk away. We help get things done.",
    ],
  },
  {
    q: "How can you help me understand what’s really happening in my business?",
    a: [
      "What appears in a report or job description doesn’t always reflect what’s happening day to day.",
      "We listen to your employees, speak with leadership, examine workflows, and, where appropriate, use technology to understand how work actually gets done.",
      "This often reveals duplicated effort, inefficient processes, overlooked talent, communication gaps, and opportunities for improvement.",
      "You gain a clearer picture of your business and the information you need to make better decisions.",
    ],
  },
  {
    q: "Can you help if I’m dealing with a difficult employee or leadership problem?",
    a: [
      "Absolutely. These are often the situations where experienced, independent advice matters most.",
      "Whether it’s conflict between employees, a struggling executive, a difficult termination, poor communication, or a leadership team that isn’t working well together, we’ve handled complex people situations for more than 25 years.",
      "We help you understand your options, make thoughtful decisions, and take practical action while treating everyone involved with professionalism and dignity.",
    ],
  },
  {
    q: "How can AI help my business, and where should I start?",
    a: [
      "Start with the work, not the technology.",
      "We help you identify repetitive tasks, inefficient workflows, and processes that could be improved before investing in AI or automation.",
      "Where technology makes sense, we work with qualified specialists to explore practical solutions that fit your business, budget, and people.",
      "The goal isn’t simply to replace tasks with technology. It’s to improve productivity, reduce unnecessary work, and give employees more opportunities to contribute their skills.",
    ],
  },
  {
    q: "Do I need new software or an IT department to work with you?",
    a: [
      "Not necessarily.",
      "We begin by understanding the systems and tools you already use. Many businesses have valuable information and capabilities they’re not fully utilizing.",
      "Where appropriate, our technology specialists can help explore ways to connect existing systems, improve reporting, or automate routine work.",
      "We don’t recommend technology simply for the sake of technology. Any solution should make business sense.",
    ],
  },
  {
    q: "Is HR Pivot Works suitable for a small business?",
    a: [
      "Yes. In fact, small and growing businesses are a central focus of our work.",
      "Whether you have 5 employees or 200, you face important decisions about your people, leadership, operations, and future growth.",
      "You may not need a full-time executive or a large consulting firm. Sometimes you simply need someone experienced who understands your challenges and can help you move forward.",
      "We tailor our support to the size, needs, and resources of your business.",
    ],
  },
  {
    q: "What does working with HR Pivot Works look like?",
    a: [
      "It starts with a confidential conversation about what’s happening in your business.",
      "From there, we agree on what support would be most useful. You might need help with one immediate issue, an independent assessment, a specific project, or ongoing advisory support.",
      "Our approach is flexible. You don’t have to go through a six-step program or commit to services you don’t need.",
      "We work directly with you, keep things practical, and stay focused on getting results.",
    ],
  },
  {
    q: "How much does it cost to work with you?",
    a: [
      "It depends on what you need, and we’re straightforward about that from the beginning.",
      "Some clients engage us for a specific challenge or short-term project. Others prefer ongoing advisory support or fractional executive leadership.",
      "We offer flexible arrangements, including hourly, project-based, and retainer options, depending on the work involved.",
      "Our first conversation is complimentary. We’ll discuss your needs, explain how we could help, and agree on a clear scope before any work begins.",
    ],
  },
];

export const PEOPLE = [
  {
    slug: "prue-sinclair",
    photo: "/people/prue-sinclair.webp",
    name: "Prudence “Prue” Sinclair",
    role: "Founder & CEO · Chief People Officer · Strategic Business, Leadership & Workforce Advisor",
    paragraphs: [
      "Prue Sinclair has spent more than 25 years working alongside founders, CEOs, boards, and executive teams, helping businesses navigate complex leadership decisions, organizational change, and workforce challenges.",
      "She’s been brought into businesses during periods of growth, mergers and acquisitions, restructuring, leadership conflict, and significant transformation. Her experience spans start-ups, scale-ups, private equity-backed companies, family businesses, and international organizations.",
      "Her expertise includes workforce redesign, organizational development, executive leadership, conflict resolution, sensitive employee transitions, and guiding organizations through mergers, integrations, and change.",
      "One of her greatest strengths is listening. Prue understands that what leaders believe is happening inside their businesses and what employees experience every day aren’t always the same. Through independent conversations, careful observation, and a willingness to ask difficult questions, she uncovers challenges, overlooked strengths, and opportunities that may never appear in management reports.",
      "Known for her ability to “see around corners,” Prue brings calm, perspective, and practical judgment to situations where the right decision isn’t always obvious.",
      "Today, through HR Pivot Works, she combines this experience with business and workforce intelligence, helping organizations simplify how work gets done, strengthen leadership, improve performance, and identify where AI and technology can genuinely add value.",
      "Her international career and executive leadership studies at MIT Sloan have shaped a broad business perspective, while her personal journey, across continents and through extraordinary adversity, has reinforced the resilience, empathy, and determination she brings to her work.",
    ],
  },
  {
    slug: "marc-krellenstein",
    photo: "/people/marc-krellenstein.webp",
    name: "Marc Krellenstein, Ph.D.",
    role: "AI Technology Advisor",
    paragraphs: [
      "Marc Krellenstein, Ph.D. is a psychologist, computer scientist, educator, and technology executive with decades of experience leading technical organizations and helping them understand and adapt to AI and other emerging technologies. He has led software development teams, founded technology companies, and taught psychology and computer science at the university level.",
      "Marc advises HR Pivot Works on the intersection of AI, human cognition, organizational behavior, and the future of work, helping clients navigate how intelligent technologies are reshaping leadership, decision-making, employee experience, and workplace learning. He is committed to ensuring that organizations adopt AI thoughtfully, leveraging its potential while keeping people at the center of innovation.",
    ],
  },
  {
    slug: "galen-schreck",
    photo: "/people/galen-schreck.webp",
    name: "Galen Schreck",
    role: "AI Technology Advisor",
    paragraphs: [
      "Galen Schreck is a seasoned technology executive with a track record of partnering with business leaders to modernize enterprise systems and drive digital transformation.",
      "At Forrester Research, he led the overhaul of core business applications, architected a next-generation AI-driven analytics platform, and played a key role in integrating multiple acquisitions. Known for developing high-performing Agile teams, Galen has delivered numerous enterprise applications on modern SaaS platforms, while guiding the adoption of AI.",
      "Currently a partner at TPP Global Services, he focuses on applying low-code and AI to improve regulatory compliance, access to data, and workflow automation.",
    ],
  },
  {
    slug: "ellen-loth",
    photo: "/people/ellen-loth.webp",
    name: "Ellen Loth",
    role: "Business process transformation & change management",
    paragraphs: [
      "Ellen Loth is an experienced leader with deep expertise in business process transformation and a passion for building teams.",
      "With a career spanning more than two decades at Forrester Research, Ellen managed a global team of managers, editors, and graphic designers. She developed and grew an extensive onshore and offshore publishing team dedicated to delivering high-quality content. By streamlining workflows and shifting lower-level tasks offshore, she significantly reduced costs and saved time while increasing the organization’s capacity to handle new products.",
      "Ellen works with leaders to modernize their business processes. She specializes in streamlining workflows and providing hands-on change management documentation and training.",
    ],
  },
];
