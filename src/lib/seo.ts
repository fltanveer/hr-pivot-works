import type { Metadata } from "next";
import { SITE, FAQ } from "@/content/site";

/**
 * Site-wide link-preview image (src/app/opengraph-image.png). A page that sets its own openGraph
 * replaces the parent's, so every page lists the image explicitly or LinkedIn shows none.
 */
export const DEFAULT_SHARE_IMAGE = {
  url: "/opengraph-image.png",
  alt: "HR Pivot Works. Doing nothing about AI is now the riskier choice.",
};

/** Per-page metadata with canonical URL and social cards. */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  image,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  /** Link-preview image. Defaults to the site image. */
  image?: { url: string; alt?: string };
}): Metadata {
  const shareImage = image ?? DEFAULT_SHARE_IMAGE;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE.name,
      locale: "en_US",
      type,
      images: [{ url: shareImage.url, width: 1200, height: 630, alt: shareImage.alt ?? title }],
      ...(publishedTime ? { publishedTime, authors: [SITE.founderShort] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  };
}

const abs = (path: string) => new URL(path, SITE.url).toString();

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": abs("/#organization"),
  name: SITE.name,
  legalName: SITE.legalName,
  description: SITE.description,
  url: SITE.url,
  logo: abs("/brand/logo-primary-color.png"),
  image: abs("/brand/logo-primary-color.png"),
  email: SITE.email,
  areaServed: [...SITE.areas, "US"],
  founder: { "@id": abs("/about#prue-sinclair") },
  sameAs: [SITE.linkedin, SITE.x],
  knowsAbout: [
    "AI workforce transformation",
    "Leadership advisory",
    "Organizational change",
    "Fractional Chief People Officer",
    "Employee listening",
  ],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": abs("/#website"),
  url: SITE.url,
  name: SITE.name,
  publisher: { "@id": abs("/#organization") },
  inLanguage: "en-US",
};

export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": abs("/about#prue-sinclair"),
  name: "Prudence Sinclair",
  alternateName: "Prue Sinclair",
  jobTitle: "Founder & CEO, Chief People Officer",
  worksFor: { "@id": abs("/#organization") },
  image: abs("/people/prue-sinclair.webp"),
  url: abs("/about"),
  sameAs: [SITE.linkedin, SITE.x],
  alumniOf: ["MIT Sloan Executive Education", "Universal College of Learning"],
};

export function faqLd(indexes?: number[]) {
  const items = indexes ? indexes.map((i) => FAQ[i]) : FAQ;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") },
    })),
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}

export function serviceLd(s: { name: string; description: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: abs(`/services/${s.slug}`),
    provider: { "@id": abs("/#organization") },
    areaServed: "US",
    audience: { "@type": "BusinessAudience", name: "Founders, CEOs, business owners and boards" },
  };
}

export function articleLd(p: { title: string; description: string; slug: string; published: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.published,
    mainEntityOfPage: abs(`/insights/${p.slug}`),
    author: { "@id": abs("/about#prue-sinclair") },
    publisher: { "@id": abs("/#organization") },
    image: abs("/opengraph-image"),
  };
}
