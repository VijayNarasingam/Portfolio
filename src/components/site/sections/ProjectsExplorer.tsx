"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import type { ProjectContent } from "@/lib/content/types";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./ProjectCard";

export function ProjectsExplorer({ projects }: { projects: ProjectContent[] }) {
  const categories = useMemo(() => {
    const unique = new Set<string>();
    for (const project of projects) {
      if (project.category) unique.add(project.category);
    }
    return ["All", ...Array.from(unique)];
  }, [projects]);

  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((project) => project.category === active)),
    [active, projects],
  );

  if (!projects.length) {
    return (
      <div className="glass-card rounded-2xl p-10 text-center">
        <p className="font-display text-lg font-bold text-white">Projects coming soon</p>
        <p className="mt-2 text-sm text-white/45">
          New case studies are being prepared. Check back shortly.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="hide-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto pb-1">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-2 text-[0.7rem] font-semibold transition-all",
                active === category
                  ? "border-violet-400/40 bg-violet-500/15 text-violet-100"
                  : "border-white/[0.1] bg-white/[0.02] text-white/45 hover:border-white/20 hover:text-white/75",
              )}
              aria-pressed={active === category}
            >
              {category}
            </button>
          ))}
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-white/30">
          <SlidersHorizontal className="h-3 w-3" />
          {filtered.length} project{filtered.length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
