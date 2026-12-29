import type { NextConfig } from "next";

// The previous WordPress site's URLs, mapped to their new homes so
// existing links and search rankings carry over.
const POSTS = [
  "ai-workforce-transformation-employee-listening",
  "leading-a-business-through-change",
  "ai-adoption-workforce-redesign",
  "the-quiet-cost-of-cutting-your-people-first",
  "ai-workforce-redesign-hidden-cost-job-cuts",
  "leadership-judgment-people-risk",
  "leadership-people-insight-may-2026-hr-pivot-works",
  "leadership-people-insight-june-2026",
  "leadership-people-insight-april-2026",
  "leadership-judgment-people-risk-2",
];

const MOVED: Record<string, string> = {
  "/how-we-help": "/services",
  "/how-we-work": "/how-i-work",
  "/who-we-work-with": "/who-i-work-with",
  "/executive-team": "/partners-and-advisors",
  "/contact-us": "/contact",
  "/blog": "/insights",
  "/terms-conditions": "/terms-and-conditions",
  "/business-ownership-investment-transition-advisory": "/services/business-ownership-investment-and-transition-advisory",
  "/immigration-global-workforce": "/services/immigration-and-global-workforce-advisory",
  "/what-happens-when-judgment-leaves-the-room": "/insights/leadership-judgment-people-risk-2",
  "/leadership-people-insight": "/insights",
  "/is-ai-making-people-decisions-in-your-organization-without-hr-in-the-room": "/insights/leadership-people-insight-may-2026-hr-pivot-works",
  // Old article "Why Cutting Leadership Development Costs More Than You Think"; same text as this post.
  "/leadership-development-during-uncertainty": "/insights/the-quiet-cost-of-cutting-your-people-first",
  "/get-to-know-us": "/about",
  "/what-we-provide": "/services",
  "/connect-with-us": "/contact",
  "/join-our-team": "/contact",
};

const nextConfig: NextConfig = {
  // 85 is used for above-the-fold hero photos: sharper at large sizes, and never the same URL as a
  // lazy copy of that photo lower on the page (which would confuse the dev LCP check).
  images: { qualities: [75, 85], remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }] },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      ...Object.entries(MOVED).map(([source, destination]) => ({ source, destination, permanent: true })),
      ...POSTS.map((slug) => ({ source: `/${slug}`, destination: `/insights/${slug}`, permanent: true })),
      // The v2–v5 design explorations stay in the code but are not reachable on the live site.
      ...(process.env.VERCEL_ENV === "production"
        ? ["v2", "v3", "v4", "v5"].flatMap((v) => [
            { source: `/${v}`, destination: "/", permanent: false },
            { source: `/${v}/:path*`, destination: "/", permanent: false },
          ])
        : []),
    ];
  },
};

export default nextConfig;
