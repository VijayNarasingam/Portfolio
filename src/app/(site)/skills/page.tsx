import type { Metadata } from "next";
import { getSiteData } from "@/lib/content/get-site-content";
import { getPreviewMode } from "@/lib/preview";
import { SkillsPageContent } from "@/components/site/sections/SkillsSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return {
    title: "Skills",
    description: data.settings.sectionCopy.skills.subtitle,
    alternates: { canonical: "/skills" },
  };
}

export default async function SkillsPage() {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return (
    <SkillsPageContent
      skills={data.skills}
      categories={data.skillCategories}
      settings={data.settings}
    />
  );
}
