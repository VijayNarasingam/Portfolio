import type { Metadata } from "next";
import { getSiteData } from "@/lib/content/get-site-content";
import { getPreviewMode } from "@/lib/preview";
import { AboutPageContent } from "@/components/site/sections/AboutSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return {
    title: "About",
    description: data.settings.sectionCopy.about.subtitle,
    alternates: { canonical: "/about" },
  };
}

export default async function AboutPage() {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return <AboutPageContent profile={data.profile} settings={data.settings} />;
}
