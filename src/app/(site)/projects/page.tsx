import type { Metadata } from "next";
import { getSiteData } from "@/lib/content/get-site-content";
import { getPreviewMode } from "@/lib/preview";
import { ProjectsPageContent } from "@/components/site/sections/ProjectsSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return {
    title: "Projects",
    description: data.settings.sectionCopy.projects.subtitle,
    alternates: { canonical: "/projects" },
  };
}

export default async function ProjectsPage() {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return <ProjectsPageContent projects={data.projects} settings={data.settings} />;
}
