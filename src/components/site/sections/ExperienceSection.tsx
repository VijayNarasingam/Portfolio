import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import type { ExperienceContent, SiteSettings } from "@/lib/content/types";
import { mediaUrl } from "@/lib/utils";
import { Reveal } from "@/components/site/motion/Reveal";
import { PageIntro } from "@/components/site/PageIntro";
import { SectionHeading } from "@/components/ui/SectionHeading";

function range(experience: ExperienceContent) {
  const end = experience.isCurrent ? "Present" : experience.endDate || "Present";
  if (!experience.startDate) return end;
  if (experience.startDate === end) return end;
  return `${experience.startDate} — ${end}`;
}

function ExperienceCard({ experience }: { experience: ExperienceContent }) {
  const logo = mediaUrl(experience.companyLogoId);

  return (
    <article className="glass-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-600/10 blur-3xl" />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="icon-tile shrink-0 overflow-hidden">
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logo} alt="" className="h-full w-full object-cover" loading="lazy" />
            ) : (
              <BriefcaseBusiness className="h-5 w-5 text-violet-300" />
            )}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-bold tracking-[-0.03em] text-white">
                {experience.role}
              </h3>
              {experience.isCurrent ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/20 bg-emerald-400/[0.08] px-2 py-0.5 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-emerald-300">
                  <span className="h-1 w-1 rounded-full bg-emerald-400" />
                  Current
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-[0.82rem] font-semibold text-violet-200/75">
              {experience.company}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.66rem] text-white/35">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-3 w-3" />
                {range(experience)}
              </span>
              {experience.location ? (
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3 w-3" />
                  {experience.location}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {experience.description ? (
        <p className="mt-4 text-[0.84rem] leading-6 text-white/55">
          {experience.description}
        </p>
      ) : null}

      {experience.responsibilities.length ? (
        <ul className="mt-4 grid gap-2">
          {experience.responsibilities.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[0.8rem] leading-6 text-white/55">
              <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-300/70" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {experience.technologies.length ? (
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
          {experience.technologies.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  );
}

export function ExperienceTimeline({
  experiences,
}: {
  experiences: ExperienceContent[];
}) {
  if (!experiences.length) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center text-sm text-white/45">
        Experience entries will appear here once they are published.
      </div>
    );
  }

  return (
    <ol className="relative ml-2 border-l border-white/[0.1] sm:ml-4">
      {experiences.map((experience, index) => (
        <li key={experience.id} className="relative pb-8 pl-7 last:pb-0 sm:pl-9">
          <span className="absolute -left-[5px] top-2 grid h-2.5 w-2.5 place-items-center rounded-full bg-violet-400 shadow-[0_0_14px_rgba(167,139,250,0.8)]" />
          {index === 0 ? (
            <span className="absolute -left-[13px] top-0 h-6 w-6 animate-pulse-ring rounded-full border border-violet-400/30" />
          ) : null}
          <Reveal delay={index * 0.04}>
            <ExperienceCard experience={experience} />
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function ExperienceSection({
  experiences,
  settings,
}: {
  experiences: ExperienceContent[];
  settings: SiteSettings;
}) {
  const copy = settings.sectionCopy.experience;
  const preview = experiences.slice(0, 2);

  return (
    <section className="section-space relative">
      <div className="container-wide">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
          action={
            <Link href="/experience" className="link-arrow">
              Full timeline
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="mt-9">
          <ExperienceTimeline experiences={preview} />
        </div>
      </div>
    </section>
  );
}

export function ExperiencePageContent({
  experiences,
  settings,
}: {
  experiences: ExperienceContent[];
  settings: SiteSettings;
}) {
  const copy = settings.sectionCopy.experience;
  const current = experiences.find((experience) => experience.isCurrent);

  return (
    <>
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        aside={
          current ? (
            <div className="flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/[0.06] px-3.5 py-2 text-[0.68rem] font-semibold text-emerald-200/80">
              <BadgeCheck className="h-3.5 w-3.5" />
              Currently at {current.company}
            </div>
          ) : null
        }
      />
      <div className="container-wide pb-16">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="glass-card rounded-2xl p-5">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-violet-300/70">
                How I work
              </p>
              <p className="mt-3 text-[0.84rem] leading-6 text-white/55">
                I like working close to the product: understanding the problem, shaping the
                interface, then building the API and data model that hold it together.
              </p>
              <div className="mt-5 grid gap-3 border-t border-white/[0.08] pt-5">
                {[
                  ["Product thinking", "Start from the real user and the real workflow."],
                  ["Clean systems", "Typed, validated, and easy for the next developer."],
                  ["Ship and refine", "Measure, fix, and improve after release."],
                ].map(([title, description]) => (
                  <div key={title} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-300/70" />
                    <div>
                      <p className="text-[0.75rem] font-bold text-white/75">{title}</p>
                      <p className="mt-0.5 text-[0.68rem] leading-5 text-white/35">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Link href="/contact" className="btn btn-secondary btn-sm mt-4 w-full">
              Work with me
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <ExperienceTimeline experiences={experiences} />
        </div>
      </div>
    </>
  );
}
