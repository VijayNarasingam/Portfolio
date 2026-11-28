import type { Metadata } from "next";
import { getSiteData } from "@/lib/content/get-site-content";
import { getPreviewMode } from "@/lib/preview";
import { ContactPageContent } from "@/components/site/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return {
    title: "Contact",
    description: data.settings.sectionCopy.contact.subtitle,
    alternates: { canonical: "/contact" },
  };
}

export default async function ContactPage() {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return (
    <ContactPageContent
      profile={data.profile}
      settings={data.settings}
      socialLinks={data.socialLinks}
    />
  );
}
