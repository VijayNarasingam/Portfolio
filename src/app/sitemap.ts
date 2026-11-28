import type { MetadataRoute } from "next";
import { getPublishedProjectSlugs } from "@/lib/content/get-site-content";
import { getSiteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const staticRoutes = ["", "/about", "/experience", "/projects", "/skills", "/services", "/contact", "/resume"];

  const now = new Date();

  let projectRoutes: MetadataRoute.Sitemap = [];
  try {
    const slugs = await getPublishedProjectSlugs();
    projectRoutes = slugs.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified: project.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  } catch {
    projectRoutes = [];
  }

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: now,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.8,
    })),
    ...projectRoutes,
  ];
}
