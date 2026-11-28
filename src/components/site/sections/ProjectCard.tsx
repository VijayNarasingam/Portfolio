import Link from "next/link";
import { ArrowUpRight, ExternalLink, Star } from "lucide-react";
import type { ProjectContent } from "@/lib/content/types";
import { mediaUrl } from "@/lib/utils";
import { BrandIcon } from "@/components/ui/BrandIcon";

function fallbackGradient(index: number) {
  const gradients = [
    "from-violet-600/30 via-indigo-500/15 to-sky-500/10",
    "from-sky-500/25 via-cyan-500/10 to-emerald-400/10",
    "from-fuchsia-500/25 via-violet-500/15 to-indigo-500/10",
    "from-amber-400/20 via-orange-500/10 to-rose-500/10",
  ];
  return gradients[index % gradients.length];
}

export function ProjectCard({
  project,
  index = 0,
}: {
  project: ProjectContent;
  index?: number;
}) {
  const image = mediaUrl(project.thumbnailId);
  const initials = project.title
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <article className="glass-card card-hover group relative flex h-full flex-col overflow-hidden rounded-[1.4rem]">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block overflow-hidden"
        aria-label={`View ${project.title} case study`}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${fallbackGradient(index)}`}
            >
              <div className="absolute inset-0 grid-bg opacity-50" />
              <span className="relative font-display text-4xl font-extrabold tracking-[-0.08em] text-white/50">
                {initials}
              </span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#05060f] via-[#05060f]/10 to-transparent" />

          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3.5">
            {project.category ? (
              <span className="rounded-full border border-white/[0.14] bg-[#05060f]/65 px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/70 backdrop-blur-md">
                {project.category}
              </span>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-1.5">
              {project.featured ? (
                <span className="grid h-6 w-6 place-items-center rounded-full border border-amber-300/25 bg-amber-300/10 text-amber-200 backdrop-blur-md">
                  <Star className="h-3 w-3 fill-current" />
                </span>
              ) : null}
              {project.year ? (
                <span className="rounded-full border border-white/[0.14] bg-[#05060f]/65 px-2.5 py-1 font-mono text-[0.56rem] text-white/55 backdrop-blur-md">
                  {project.year}
                </span>
              ) : null}
            </div>
          </div>

          <span className="absolute bottom-3 right-3 grid h-9 w-9 translate-y-1 place-items-center rounded-full border border-white/15 bg-[#05060f]/70 text-white/80 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[1.15rem] font-bold leading-tight tracking-[-0.03em] text-white">
          <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-violet-200">
            {project.title}
          </Link>
        </h3>
        {project.summary ? (
          <p className="mt-2 line-clamp-2 text-[0.78rem] leading-6 text-white/45">
            {project.summary}
          </p>
        ) : null}

        {project.techStack.length ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span key={tech} className="chip text-[0.58rem]">
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 ? (
              <span className="chip text-[0.58rem] text-white/40">
                +{project.techStack.length - 4}
              </span>
            ) : null}
          </div>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="text-[0.7rem] font-bold text-violet-300 transition-colors hover:text-violet-200"
          >
            View case study
          </Link>
          <div className="flex items-center gap-1">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-8 w-8 place-items-center rounded-full text-white/35 transition-colors hover:bg-white/[0.06] hover:text-white"
                aria-label={`${project.title} source code on GitHub`}
              >
                <BrandIcon name="github" className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-8 w-8 place-items-center rounded-full text-white/35 transition-colors hover:bg-white/[0.06] hover:text-white"
                aria-label={`Open ${project.title} live site`}
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
