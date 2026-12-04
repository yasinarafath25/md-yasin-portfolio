import type { MetadataRoute } from "next";
import { getArticles, getProjects } from "@/lib/api";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([getProjects(), getArticles()]);
  const entry = (path: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    priority,
    lastModified: lastModified || undefined,
    alternates: { languages: { en: `${SITE_URL}${path === "/" ? "" : path}`, bn: `${SITE_URL}/bn${path === "/" ? "" : path}` } },
  });
  return [
    entry("/", 1),
    entry("/projects", 0.8),
    entry("/blog", 0.8),
    ...projects.map((p) => entry(`/projects/${p.slug}`, 0.7)),
    ...articles.map((a) => entry(`/blog/${a.slug}`, 0.6, a.published_at)),
  ];
}
