import type { Metadata } from "next";
import { getSiteData } from "@/lib/content/get-site-content";
import { getPreviewMode } from "@/lib/preview";
import { PrintButton } from "@/components/site/PrintButton";
import { groupSkills } from "@/components/site/sections/SkillsSection";
import { LogoMark } from "@/components/ui/LogoMark";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  return {
    title: "Résumé",
    description: `Résumé for ${data.profile.name}, ${data.profile.title}.`,
    alternates: { canonical: "/resume" },
    robots: { index: true, follow: true },
  };
}

export default async function ResumePage() {
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  const { profile, settings, experiences, projects, skills, skillCategories } = data;
  const groups = groupSkills(skills, skillCategories);
  const summary = profile.about.split(/\n{2,}/)[0];

  return (
    <div className="container-wide print-page pb-16 pt-28 sm:pt-32">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="eyebrow">Résumé</span>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-[-0.04em] text-white">
            {profile.name}
          </h1>
        </div>
        <PrintButton />
      </div>

      <article className="resume-doc glass-card rounded-[1.5rem] p-6 sm:p-9">
        <header className="flex flex-col gap-5 border-b border-white/[0.1] pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <LogoMark initials={profile.initials} size="lg" />
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-[-0.04em] text-white sm:text-3xl">
                {profile.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-violet-200/80">{profile.title}</p>
              <p className="mt-1 text-[0.72rem] text-white/40">
                {settings.contact.location}
              </p>
            </div>
          </div>
          <div className="grid gap-1.5 text-[0.72rem] text-white/55 sm:text-right">
            <a href={`mailto:${settings.contact.email}`} className="hover:text-white">
              {settings.contact.email}
            </a>
            {settings.contact.phone ? (
              <a
                href={`tel:${settings.contact.phone.replace(/\s+/g, "")}`}
                className="hover:text-white"
              >
                {settings.contact.phone}
              </a>
            ) : null}
            {data.socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white sm:justify-end"
              >
                <BrandIcon name={social.icon} className="h-3 w-3" />
                {social.label}
              </a>
            ))}
          </div>
        </header>

        <section className="mt-6">
          <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-violet-300/70">
            Profile
          </h3>
          <p className="mt-2 text-[0.82rem] leading-7 text-white/55">{summary}</p>
        </section>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <section>
              <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-violet-300/70">
                Experience
              </h3>
              <div className="mt-3 grid gap-5">
                {experiences.map((experience) => (
                  <div key={experience.id} className="border-l border-white/[0.12] pl-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <h4 className="font-display text-[0.98rem] font-bold text-white">
                        {experience.role}
                      </h4>
                      <span className="font-mono text-[0.58rem] text-white/35">
                        {experience.startDate} —{" "}
                        {experience.isCurrent ? "Present" : experience.endDate || "Present"}
                      </span>
                    </div>
                    <p className="text-[0.76rem] font-semibold text-violet-200/70">
                      {experience.company}
                      {experience.location ? ` · ${experience.location}` : ""}
                    </p>
                    {experience.description ? (
                      <p className="mt-2 text-[0.75rem] leading-6 text-white/45">
                        {experience.description}
                      </p>
                    ) : null}
                    {experience.responsibilities.length ? (
                      <ul className="mt-2 grid gap-1 text-[0.72rem] leading-5 text-white/45">
                        {experience.responsibilities.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-300/60" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {experience.technologies.length ? (
                      <p className="mt-2 font-mono text-[0.6rem] text-white/30">
                        {experience.technologies.join(" · ")}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-violet-300/70">
                Selected projects
              </h3>
              <div className="mt-3 grid gap-3">
                {projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-[0.82rem] font-bold text-white/80">{project.title}</h4>
                      <span className="font-mono text-[0.55rem] text-white/30">
                        {project.year || formatDate(project.createdAt)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[0.72rem] leading-5 text-white/40">
                      {project.summary}
                    </p>
                    {project.techStack.length ? (
                      <p className="mt-1 font-mono text-[0.58rem] text-white/25">
                        {project.techStack.join(" · ")}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="grid content-start gap-6">
            <section>
              <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-violet-300/70">
                Skills
              </h3>
              <div className="mt-3 grid gap-3">
                {groups.map((group) => (
                  <div key={group.name}>
                    <p className="text-[0.7rem] font-bold text-white/65">{group.name}</p>
                    <p className="mt-1 text-[0.68rem] leading-5 text-white/40">
                      {group.skills.map((skill) => skill.name).join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-violet-300/70">
                Interests
              </h3>
              <p className="mt-2 text-[0.7rem] leading-6 text-white/40">
                {profile.interests.join(" · ")}
              </p>
            </section>

            <section>
              <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-violet-300/70">
                Availability
              </h3>
              <p className="mt-2 text-[0.7rem] leading-6 text-white/40">
                {settings.contact.availability}
              </p>
            </section>
          </aside>
        </div>

        <footer className="mt-8 border-t border-white/[0.08] pt-4 font-mono text-[0.55rem] text-white/25">
          {profile.name} · {profile.title} · {settings.contact.email}
        </footer>
      </article>
    </div>
  );
}
