import { cache } from "react";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  experiences,
  profiles,
  projects,
  services,
  siteSettings,
  skillCategories,
  skills,
  socialLinks,
} from "@/lib/db/schema";
import { deepMerge } from "@/lib/utils";
import { DEFAULT_PROFILE, DEFAULT_SETTINGS } from "./defaults";
import type {
  ExperienceContent,
  ProfileContent,
  ProjectContent,
  PublicSiteData,
  ServiceContent,
  SiteSettings,
  SkillCategory,
  SkillContent,
  SocialLinkContent,
} from "./types";

export function projectRowToContent(row: typeof projects.$inferSelect): ProjectContent {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    description: row.description,
    category: row.category,
    year: row.year,
    thumbnailId: row.thumbnailId,
    screenshots: Array.isArray(row.screenshots) ? row.screenshots : [],
    techStack: Array.isArray(row.techStack) ? row.techStack : [],
    githubUrl: row.githubUrl,
    liveUrl: row.liveUrl,
    featured: row.featured,
    status: row.status,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    publishedAt: row.publishedAt?.toISOString() ?? null,
  };
}

export function experienceRowToContent(
  row: typeof experiences.$inferSelect,
): ExperienceContent {
  return {
    id: row.id,
    company: row.company,
    role: row.role,
    location: row.location,
    startDate: row.startDate,
    endDate: row.endDate,
    isCurrent: row.isCurrent,
    description: row.description,
    responsibilities: Array.isArray(row.responsibilities) ? row.responsibilities : [],
    technologies: Array.isArray(row.technologies) ? row.technologies : [],
    companyLogoId: row.companyLogoId,
    companyImageId: row.companyImageId,
    status: row.status,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    publishedAt: row.publishedAt?.toISOString() ?? null,
  };
}

export function skillRowToContent(row: typeof skills.$inferSelect): SkillContent {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    level: row.level,
    icon: row.icon,
    color: row.color,
    status: row.status,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export function skillCategoryRowToContent(
  row: typeof skillCategories.$inferSelect,
): SkillCategory {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
  };
}

export function socialRowToContent(row: typeof socialLinks.$inferSelect): SocialLinkContent {
  return {
    id: row.id,
    platform: row.platform,
    label: row.label,
    url: row.url,
    icon: row.icon,
    status: row.status,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export function serviceRowToContent(row: typeof services.$inferSelect): ServiceContent {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    icon: row.icon,
    features: Array.isArray(row.features) ? row.features : [],
    status: row.status,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export function mergeProfile(value: unknown): ProfileContent {
  const merged = deepMerge(DEFAULT_PROFILE, value);
  return {
    ...merged,
    interests: Array.isArray(merged.interests) ? merged.interests : [],
    profileInfo: Array.isArray(merged.profileInfo) ? merged.profileInfo : [],
  };
}

export function mergeSettings(value: unknown): SiteSettings {
  const merged = deepMerge(DEFAULT_SETTINGS, value);
  return {
    ...merged,
    sections: Array.isArray(merged.sections) && merged.sections.length
      ? merged.sections
          .map((section, index) => ({ ...section, order: section.order ?? index + 1 }))
          .sort((a, b) => a.order - b.order)
      : DEFAULT_SETTINGS.sections,
    stats: Array.isArray(merged.stats) ? merged.stats : DEFAULT_SETTINGS.stats,
  };
}

/**
 * The public site always reads published content. Admin preview mode reads the
 * draft copies so editors can see unpublished changes before publishing.
 */
export const getSiteData = cache(async (preview: boolean): Promise<PublicSiteData> => {
  const [[profileRow], [settingsRow]] = await Promise.all([
    db.select().from(profiles).where(eq(profiles.id, 1)).limit(1),
    db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1),
  ]);

  const profile = mergeProfile(
    profileRow ? (preview ? profileRow.draft : profileRow.published) : DEFAULT_PROFILE,
  );
  const settings = mergeSettings(
    settingsRow ? (preview ? settingsRow.draft : settingsRow.published) : DEFAULT_SETTINGS,
  );

  const [projectRows, experienceRows, skillRows, categoryRows, socialRows, serviceRows] =
    await Promise.all([
      db
        .select()
        .from(projects)
        .where(preview ? undefined : eq(projects.status, "published"))
        .orderBy(asc(projects.sortOrder), desc(projects.createdAt)),
      db
        .select()
        .from(experiences)
        .where(preview ? undefined : eq(experiences.status, "published"))
        .orderBy(asc(experiences.sortOrder), desc(experiences.createdAt)),
      db
        .select()
        .from(skills)
        .where(preview ? undefined : eq(skills.status, "published"))
        .orderBy(asc(skills.sortOrder), asc(skills.name)),
      db
        .select()
        .from(skillCategories)
        .orderBy(asc(skillCategories.sortOrder), asc(skillCategories.name)),
      db
        .select()
        .from(socialLinks)
        .where(preview ? undefined : eq(socialLinks.status, "published"))
        .orderBy(asc(socialLinks.sortOrder)),
      db
        .select()
        .from(services)
        .where(preview ? undefined : eq(services.status, "published"))
        .orderBy(asc(services.sortOrder)),
    ]);

  const projectContent = projectRows.map(projectRowToContent);
  const featured = projectContent.filter((project) => project.featured).slice(0, 3);
  const featuredProjects = featured.length
    ? featured
    : projectContent.slice(0, 3);

  return {
    profile,
    settings,
    projects: projectContent,
    featuredProjects,
    experiences: experienceRows.map(experienceRowToContent),
    skills: skillRows.map(skillRowToContent),
    skillCategories: categoryRows.map(skillCategoryRowToContent),
    socialLinks: socialRows.map(socialRowToContent),
    services: serviceRows.map(serviceRowToContent),
    preview,
  };
});

export const getProjectBySlug = cache(async (slug: string, preview: boolean) => {
  const [row] = await db
    .select()
    .from(projects)
    .where(eq(projects.slug, slug))
    .limit(1);

  if (!row) return null;
  if (row.status !== "published" && !preview) return null;
  return projectRowToContent(row);
});

export const getPublishedProjectSlugs = cache(async () => {
  const rows = await db
    .select({ slug: projects.slug, updatedAt: projects.updatedAt })
    .from(projects)
    .where(eq(projects.status, "published"))
    .orderBy(desc(projects.updatedAt));
  return rows;
});
