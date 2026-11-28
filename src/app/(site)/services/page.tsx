import type { Metadata } from "next";
import { getSiteData } from "@/lib/content/get-site-content";
import { getPreviewMode } from "@/lib/preview";
import { ServicesPageContent } from "@/components/site/sections/ServicesSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return {
    title: "Services",
    description: data.settings.sectionCopy.services.subtitle,
    alternates: { canonical: "/services" },
  };
}

export default async function ServicesPage() {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return <ServicesPageContent services={data.services} settings={data.settings} />;
}
