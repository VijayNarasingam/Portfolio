import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectContent, SiteSettings } from "@/lib/content/types";
import { PageIntro } from "@/components/site/PageIntro";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { ProjectsExplorer } from "./ProjectsExplorer";

export function ProjectsSection({
  projects,
  settings,
}: {
  projects: ProjectContent[];
  settings: SiteSettings;
}) {
  const copy = settings.sectionCopy.projects;
  const featured = projects.slice(0, 3);

  return (
    <section className="section-space relative">
      <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-sky-500/[0.06] blur-3xl" />
      <div className="container-wide relative">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
          action={
            <Link href="/projects" className="link-arrow">
              All projects
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {featured.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsPageContent({
  projects,
  settings,
}: {
  projects: ProjectContent[];
  settings: SiteSettings;
}) {
  const copy = settings.sectionCopy.projects;

  return (
    <>
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        aside={
          <span className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-white/45">
            {projects.length} case studies
          </span>
        }
      />
      <div className="container-wide pb-16">
        <ProjectsExplorer projects={projects} />
      </div>
    </>
  );
}
