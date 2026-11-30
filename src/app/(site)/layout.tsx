import type { Metadata } from "next";
import { getSiteData } from "@/lib/content/get-site-content";
import { getPreviewMode } from "@/lib/preview";
import { MotionProvider } from "@/components/site/motion/MotionProvider";
import { ScrollProgress } from "@/components/site/motion/ScrollProgress";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PreviewBanner } from "@/components/site/PreviewBanner";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);

  return {
    title: data.settings.seoTitle,
    description: data.settings.seoDescription,
    openGraph: {
      type: "website",
      title: data.settings.seoTitle,
      description: data.settings.seoDescription,
      siteName: data.settings.siteName,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: data.settings.seoTitle,
      description: data.settings.seoDescription,
    },
    robots: preview ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);

  return (
    <MotionProvider settings={data.settings.animations}>
      <ScrollProgress />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader
        profile={{
          name: data.profile.name,
          initials: data.profile.initials,
          title: data.profile.title,
        }}
        contactCta={data.settings.hero.contactCta}
        contactEmail={data.settings.contact.email}
        socialLinks={data.socialLinks.slice(0, 5).map(({ id, url, label, icon }) => ({
          id,
          url,
          label,
          icon,
        }))}
      />
      <PreviewBanner preview={preview} />
      <main id="main" className="relative z-10">
        {children}
      </main>
      <SiteFooter
        profile={data.profile}
        settings={data.settings}
        socialLinks={data.socialLinks}
      />
    </MotionProvider>
  );
}
