import type { MetadataRoute } from "next";
import { fetchPosts } from "@/lib/articles";
import { SERVICES } from "@/content/services";
import { SITE } from "@/content/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await fetchPosts();
  const url = (path: string) => `${SITE.url}${path}`;
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["", 1, "monthly"],
    ["/about", 0.9, "yearly"],
    ["/services", 0.9, "monthly"],
    ["/how-i-work", 0.8, "yearly"],
    ["/who-i-work-with", 0.7, "yearly"],
    ["/partners-and-advisors", 0.7, "yearly"],
    ["/testimonials", 0.6, "yearly"],
    ["/insights", 0.8, "weekly"],
    ["/contact", 0.8, "yearly"],
    ["/privacy-policy", 0.2, "yearly"],
    ["/terms-and-conditions", 0.2, "yearly"],
    ["/disclaimer", 0.2, "yearly"],
    ["/cookies", 0.2, "yearly"],
  ];
  return [
    ...pages.map(([path, priority, changeFrequency]) => ({ url: url(path), priority, changeFrequency })),
    ...SERVICES.map((s) => ({ url: url(`/services/${s.slug}`), priority: 0.8, changeFrequency: "monthly" as const })),
    ...posts.map((p) => ({ url: url(`/insights/${p.slug}`), lastModified: p.published, priority: 0.6, changeFrequency: "yearly" as const })),
  ];
}
