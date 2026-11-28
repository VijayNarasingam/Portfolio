import Link from "next/link";
import { ArrowUpRight, Boxes, Sparkles } from "lucide-react";
import type {
  SiteSettings,
  SkillCategory,
  SkillContent,
} from "@/lib/content/types";
import { cn } from "@/lib/utils";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { PageIntro } from "@/components/site/PageIntro";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/site/motion/Reveal";

export function groupSkills(
  skills: SkillContent[],
  categories: SkillCategory[],
) {
  const known = new Set(categories.map((category) => category.name));
  const extra = Array.from(new Set(skills.map((skill) => skill.category)))
    .filter((category) => category && !known.has(category))
    .sort((a, b) => a.localeCompare(b));

  const ordered = [
    ...categories.map((category) => category.name),
    ...extra,
    ...(skills.some((skill) => !skill.category) ? [""] : []),
  ];

  return ordered
    .map((name) => ({
      name: name || "Other",
      skills: skills.filter((skill) => skill.category === name),
    }))
    .filter((group) => group.skills.length > 0);
}

function SkillTile({ skill, showLevel }: { skill: SkillContent; showLevel?: boolean }) {
  return (
    <div className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2.5 transition-all hover:-translate-y-0.5 hover:border-violet-400/30 hover:bg-white/[0.04]">
      <span
        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.08]"
        style={{ backgroundColor: `${skill.color}12` }}
      >
        <BrandIcon name={skill.icon} className="h-4 w-4" color={skill.color} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[0.76rem] font-semibold text-white/75 transition-colors group-hover:text-white">
          {skill.name}
        </span>
        {showLevel && skill.level !== null ? (
          <span className="mt-1.5 flex items-center gap-2">
            <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-violet-500 to-sky-400"
                style={{ width: `${skill.level}%` }}
              />
            </span>
            <span className="font-mono text-[0.52rem] text-white/30">{skill.level}%</span>
          </span>
        ) : null}
      </span>
    </div>
  );
}

export function SkillsSection({
  skills,
  categories,
  settings,
}: {
  skills: SkillContent[];
  categories: SkillCategory[];
  settings: SiteSettings;
}) {
  const copy = settings.sectionCopy.skills;
  const groups = groupSkills(skills, categories).slice(0, 4);

  return (
    <section className="section-space relative">
      <div className="container-wide">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
          action={
            <Link href="/skills" className="link-arrow">
              Full toolkit
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
        />

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group, index) => (
            <Reveal key={group.name} delay={index * 0.04}>
              <div className="glass-card h-full rounded-2xl p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-[0.92rem] font-bold tracking-[-0.02em] text-white">
                    {group.name}
                  </h3>
                  <span className="font-mono text-[0.56rem] text-white/25">
                    {String(group.skills.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-3 grid gap-1.5">
                  {group.skills.slice(0, 6).map((skill) => (
                    <SkillTile key={skill.id} skill={skill} />
                  ))}
                </div>
                {group.skills.length > 6 ? (
                  <p className="mt-2.5 text-[0.62rem] text-white/30">
                    +{group.skills.length - 6} more
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsPageContent({
  skills,
  categories,
  settings,
}: {
  skills: SkillContent[];
  categories: SkillCategory[];
  settings: SiteSettings;
}) {
  const copy = settings.sectionCopy.skills;
  const groups = groupSkills(skills, categories);

  return (
    <>
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        aside={
          <div className="flex flex-wrap gap-2">
            <span className="chip">
              <Boxes className="h-3 w-3" />
              {groups.length} categories
            </span>
            <span className="chip chip-accent">
              <Sparkles className="h-3 w-3" />
              {skills.length} skills
            </span>
          </div>
        }
      />
      <div className="container-wide pb-16">
        <div className="grid gap-5 lg:grid-cols-2">
          {groups.map((group, index) => (
            <Reveal key={group.name} delay={index * 0.03}>
              <div className="glass-card h-full rounded-2xl p-5">
                <div className="flex items-end justify-between gap-3 border-b border-white/[0.07] pb-3.5">
                  <div>
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-violet-300/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-1 font-display text-lg font-bold tracking-[-0.03em] text-white">
                      {group.name}
                    </h2>
                  </div>
                  <span className="font-mono text-[0.58rem] text-white/25">
                    {group.skills.length} tools
                  </span>
                </div>
                <div
                  className={cn(
                    "mt-4 grid gap-1.5",
                    group.skills.length > 5 ? "sm:grid-cols-2" : "sm:grid-cols-2",
                  )}
                >
                  {group.skills.map((skill) => (
                    <SkillTile key={skill.id} skill={skill} showLevel />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-r from-violet-600/[0.12] via-indigo-500/[0.06] to-sky-500/[0.08] p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-violet-600/20 blur-3xl" />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-violet-200/60">
                  Always learning
                </p>
                <p className="mt-2 max-w-xl text-[0.9rem] leading-7 text-white/60">
                  The stack keeps moving. I stay current by building real projects, reading the
                  source, and testing ideas in the browser before they reach production.
                </p>
              </div>
              <Link href="/contact" className="btn btn-primary shrink-0">
                Let&apos;s build together
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
