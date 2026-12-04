import { SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";
import { getArticles, getProjects } from "@/lib/api";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_URL;
  const [projects, articles] = await Promise.all([getProjects(), getArticles()]);
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/projects`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, priority: 0.7 })),
    ...articles.map((a) => ({
      url: `${base}/blog/${a.slug}`,
      lastModified: a.published_at || undefined,
      priority: 0.6,
    })),
  ];
}
