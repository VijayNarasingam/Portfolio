import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ExternalLink,
  Layers,
  Star,
} from "lucide-react";
import { getProjectBySlug, getSiteData } from "@/lib/content/get-site-content";
import { getPreviewMode } from "@/lib/preview";
import { mediaUrl } from "@/lib/utils";
import { RichText } from "@/components/ui/RichText";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ProjectCard } from "@/components/site/sections/ProjectCard";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const preview = await getPreviewMode();
  const project = await getProjectBySlug(slug, preview);

  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.summary,
      images: project.thumbnailId ? [{ url: `/api/media/${project.thumbnailId}` }] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const preview = await getPreviewMode();
  const data = await getSiteData(preview);
  const project = await getProjectBySlug(slug, preview);

  if (!project) notFound();

  const thumbnail = mediaUrl(project.thumbnailId);
  const gallery = project.screenshots
    .filter((id) => id !== project.thumbnailId)
    .map((id) => mediaUrl(id))
    .filter((url): url is string => Boolean(url));
  const related = data.projects.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <>
      <article className="container-wide pb-16 pt-28 sm:pt-32">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-[0.7rem] font-semibold text-white/40 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All projects
        </Link>

        <header className="mt-7 grid gap-6 border-b border-white/[0.08] pb-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {project.category ? (
                <span className="chip chip-accent">{project.category}</span>
              ) : null}
              {project.year ? (
                <span className="chip">
                  <CalendarDays className="h-3 w-3" />
                  {project.year}
                </span>
              ) : null}
              {project.featured ? (
                <span className="chip">
                  <Star className="h-3 w-3 text-amber-300" />
                  Featured
                </span>
              ) : null}
            </div>
            <h1 className="display mt-4 text-[clamp(2.4rem,5.4vw,4.2rem)] font-extrabold text-white">
              {project.title}
            </h1>
            {project.summary ? (
              <p className="mt-4 max-w-2xl text-[0.92rem] leading-7 text-white/50">
                {project.summary}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-2 lg:justify-end">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                Live site
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <BrandIcon name="github" className="h-3.5 w-3.5" />
                Source code
              </a>
            ) : null}
          </div>
        </header>

        <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-white/[0.1] bg-[#080d1d] shadow-[0_30px_100px_rgba(2,6,23,0.5)]">
          <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-3 truncate rounded-md border border-white/[0.06] bg-[#050914] px-3 py-1 font-mono text-[0.58rem] text-white/30">
              {project.liveUrl ?? `vijay-portfolio/projects/${project.slug}`}
            </span>
          </div>
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            {thumbnail ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={thumbnail}
                alt={`${project.title} preview`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="grid h-full place-items-center bg-gradient-to-br from-violet-600/20 via-[#0a0e22] to-sky-500/10">
                <span className="font-display text-6xl font-extrabold tracking-[-0.08em] text-white/20">
                  {project.title.slice(0, 2).toUpperCase()}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          <div>
            <h2 className="font-display text-xl font-bold tracking-[-0.03em] text-white">
              About this project
            </h2>
            <RichText
              content={project.description || project.summary}
              className="mt-3"
            />

            {gallery.length ? (
              <div className="mt-10">
                <h2 className="font-display text-xl font-bold tracking-[-0.03em] text-white">
                  More screens
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {gallery.map((src, index) => (
                    <div
                      key={src}
                      className="overflow-hidden rounded-xl border border-white/[0.09] bg-[#080d1d]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={`${project.title} screenshot ${index + 1}`}
                        className="w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="glass-card rounded-2xl p-5">
              <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-violet-300/60">
                Project details
              </h2>
              <dl className="mt-4 grid gap-3">
                {project.category ? (
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-3">
                    <dt className="text-[0.68rem] text-white/35">Category</dt>
                    <dd className="text-right text-[0.72rem] font-semibold text-white/70">
                      {project.category}
                    </dd>
                  </div>
                ) : null}
                {project.year ? (
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-3">
                    <dt className="text-[0.68rem] text-white/35">Year</dt>
                    <dd className="text-[0.72rem] font-semibold text-white/70">{project.year}</dd>
                  </div>
                ) : null}
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[0.68rem] text-white/35">Stack</dt>
                  <dd className="flex max-w-[65%] flex-wrap justify-end gap-1">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="chip text-[0.55rem]">
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 grid gap-2 border-t border-white/[0.08] pt-4">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm w-full"
                  >
                    Visit live site
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm w-full"
                  >
                    <BrandIcon name="github" className="h-3.5 w-3.5" />
                    View repository
                  </a>
                ) : null}
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-violet-400/20 bg-violet-500/[0.06] p-5">
              <Layers className="h-5 w-5 text-violet-300" />
              <p className="mt-3 font-display text-base font-bold text-white">
                Need something similar?
              </p>
              <p className="mt-1.5 text-[0.7rem] leading-5 text-white/40">
                I can help scope, design and build it end to end.
              </p>
              <Link href="/contact" className="btn btn-primary btn-sm mt-4 w-full">
                Let&apos;s talk
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </article>

      {related.length ? (
        <section className="border-t border-white/[0.07] py-14">
          <div className="container-wide">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Keep exploring</span>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.04em] text-white">
                  More projects
                </h2>
              </div>
              <Link href="/projects" className="link-arrow hidden sm:inline-flex">
                All projects
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <ProjectCard key={item.id} project={item} index={index} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
