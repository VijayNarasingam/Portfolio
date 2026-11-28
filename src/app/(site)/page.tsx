import type { Metadata } from "next";
import { getSiteData } from "@/lib/content/get-site-content";
import { getPreviewMode } from "@/lib/preview";
import { HeroSection } from "@/components/site/sections/HeroSection";
import { AboutSection } from "@/components/site/sections/AboutSection";
import { ExperienceSection } from "@/components/site/sections/ExperienceSection";
import { ProjectsSection } from "@/components/site/sections/ProjectsSection";
import { SkillsSection } from "@/components/site/sections/SkillsSection";
import { ServicesSection } from "@/components/site/sections/ServicesSection";
import { ContactSection } from "@/components/site/sections/ContactSection";
import type { PublicSiteData, SectionKey } from "@/lib/content/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return {
    title: data.settings.seoTitle,
    description: data.settings.seoDescription,
    alternates: { canonical: "/" },
  };
}

function renderSection(key: SectionKey, data: PublicSiteData) {
  switch (key) {
    case "about":
      return <AboutSection profile={data.profile} settings={data.settings} />;
    case "experience":
      return <ExperienceSection experiences={data.experiences} settings={data.settings} />;
    case "projects":
      return <ProjectsSection projects={data.featuredProjects} settings={data.settings} />;
    case "skills":
      return (
        <SkillsSection
          skills={data.skills}
          categories={data.skillCategories}
          settings={data.settings}
        />
      );
    case "services":
      return <ServicesSection services={data.services} settings={data.settings} />;
    case "contact":
      return (
        <ContactSection
          settings={data.settings}
          socialLinks={data.socialLinks}
        />
      );
    default:
      return null;
  }
}

export default async function HomePage() {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  const sections = [...data.settings.sections]
    .filter((section) => section.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <>
      <HeroSection
        profile={data.profile}
        settings={data.settings}
        socialLinks={data.socialLinks}
      />
      {sections.map((section) => (
        <div key={section.key} id={section.key}>
          {renderSection(section.key, data)}
        </div>
      ))}
    </>
  );
}
