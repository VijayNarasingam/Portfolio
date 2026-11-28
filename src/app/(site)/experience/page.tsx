import type { Metadata } from "next";
import { getSiteData } from "@/lib/content/get-site-content";
import { getPreviewMode } from "@/lib/preview";
import { ExperiencePageContent } from "@/components/site/sections/ExperienceSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return {
    title: "Experience",
    description: data.settings.sectionCopy.experience.subtitle,
    alternates: { canonical: "/experience" },
  };
}

export default async function ExperiencePage() {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return <ExperiencePageContent experiences={data.experiences} settings={data.settings} />;
}
