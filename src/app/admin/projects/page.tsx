"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { adminFetch, json } from "../api";

interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  status: "draft" | "published";
  featured: boolean;
  techStack: string[];
}

const statusStyles: Record<string, string> = {
  published: "border-emerald-300/20 bg-emerald-400/[0.08] text-emerald-300",
  draft: "border-amber-300/20 bg-amber-300/[0.08] text-amber-300",
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    let cancelled = false;
    json<{ projects: Project[] }>("/api/admin/projects")
      .then((data) => {
        if (!cancelled) setProjects(data.projects);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleDelete(project: Project) {
    if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) {
      return;
    }
    setDeletingId(project.id);
    setError("");
    try {
      await adminFetch(`/projects/${project.id}`, { method: "DELETE" });
      setProjects((prev) => prev.filter((item) => item.id !== project.id));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setDeletingId(null);
    }
  }

  const filtered = projects.filter((project) => {
    const matchesSearch =
      !search ||
      project.title.toLowerCase().includes(search.toLowerCase()) ||
      project.slug.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
            Projects
          </h1>
          <p className="text-[0.6rem] text-white/40">Manage your project entries</p>
        </div>
        <ButtonLink href="/admin/projects/new" variant="primary">
          <Plus className="h-4 w-4" /> Add Project
        </ButtonLink>
      </div>

      {error ? (
        <div className="alert alert-error flex items-center gap-2">{error}</div>
      ) : null}

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-white/25" />
            <input
              className="input pl-9 pr-3 w-full"
              placeholder="Search projects…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select
              className="input-sm bg-transparent text-white/70 border-none focus:ring-0"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="all">All status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {["Project", "Category", "Status", "Year", "Actions"].map(
                  (heading) => (
                    <th
                      key={heading}
                      className={`px-6 py-3 text-[0.58rem] font-mono uppercase tracking-[0.14em] text-white/30 ${
                        heading === "Actions" ? "text-right" : ""
                      }`}
                    >
                      {heading}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {loading ? (
                <tr>
                  <td className="px-6 py-6 text-[0.65rem] text-white/40" colSpan={5}>
                    Loading projects…
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td className="px-6 py-6 text-[0.65rem] text-white/40" colSpan={5}>
                    {projects.length === 0
                      ? "No projects yet. Add your first project."
                      : "No projects match your filters."}
                  </td>
                </tr>
              ) : (
                filtered.map((project) => (
                  <tr key={project.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center">
                          <span className="text-[0.55rem] font-mono text-white/40">
                            {project.title.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-white block">
                            {project.title}
                          </span>
                          <span className="text-[0.58rem] text-white/40 font-mono">
                            {project.slug}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[0.6rem] text-white/50">
                        {project.category || "—"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-[0.58rem] font-medium ${
                          statusStyles[project.status] ?? statusStyles.draft
                        }`}
                      >
                        {project.status === "published" ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[0.6rem] text-white/50">
                        {project.year || "—"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <Link
                          href={`/admin/projects/${project.id}`}
                          className="h-8 w-8 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/50 hover:text-violet-300 hover:border-violet-400/40"
                          aria-label={`Edit ${project.title}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          className="h-8 w-8 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/50 hover:text-rose-400 hover:border-rose-400/40 disabled:opacity-50"
                          onClick={() => handleDelete(project)}
                          disabled={deletingId === project.id}
                          aria-label={`Delete ${project.title}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
