"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { adminFetch, json } from "../../api";

interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  year: string;
  thumbnailId: string | null;
  screenshots: string[];
  techStack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
  status: "draft" | "published";
  sortOrder: number;
}

interface FormState {
  title: string;
  slug: string;
  summary: string;
  description: string;
  category: string;
  year: string;
  sortOrder: string;
  techStack: string;
  githubUrl: string;
  liveUrl: string;
  thumbnailId: string;
  screenshots: string;
  featured: boolean;
  status: "draft" | "published";
}

const EMPTY_FORM: FormState = {
  title: "",
  slug: "",
  summary: "",
  description: "",
  category: "",
  year: "",
  sortOrder: "0",
  techStack: "",
  githubUrl: "",
  liveUrl: "",
  thumbnailId: "",
  screenshots: "",
  featured: false,
  status: "draft",
};

function toForm(project: ProjectRecord): FormState {
  return {
    title: project.title,
    slug: project.slug,
    summary: project.summary,
    description: project.description,
    category: project.category,
    year: project.year,
    sortOrder: String(project.sortOrder ?? 0),
    techStack: project.techStack.join(", "),
    githubUrl: project.githubUrl ?? "",
    liveUrl: project.liveUrl ?? "",
    thumbnailId: project.thumbnailId ?? "",
    screenshots: project.screenshots.join(", "),
    featured: project.featured,
    status: project.status,
  };
}

function splitList(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function ProjectFormPage() {
  const params = useParams();
  const router = useRouter();
  const rawId = params.id as string | undefined;
  const mode = rawId && rawId !== "new" ? "edit" : "create";

  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [loading, setLoading] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (mode !== "edit" || !rawId) return;
    let cancelled = false;
    (async () => {
      try {
        const data = await json<{ project: ProjectRecord }>(
          `/api/admin/projects/${rawId}`,
        );
        if (!cancelled) setForm(toForm(data.project));
      } catch (err) {
        if (!cancelled) setError((err as Error).message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [mode, rawId]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = useCallback(
    async (status: "draft" | "published") => {
      setError("");
      setSaving(true);
      try {
        const payload = {
          title: form.title,
          slug: form.slug,
          summary: form.summary,
          description: form.description,
          category: form.category,
          year: form.year,
          thumbnailId: form.thumbnailId.trim() || null,
          screenshots: splitList(form.screenshots),
          techStack: splitList(form.techStack),
          githubUrl: form.githubUrl.trim() || null,
          liveUrl: form.liveUrl.trim() || null,
          featured: form.featured,
          status,
          sortOrder: Number(form.sortOrder) || 0,
        };

        if (mode === "create") {
          await adminFetch("/projects", {
            method: "POST",
            body: JSON.stringify(payload),
          });
        } else {
          await adminFetch(`/projects/${rawId}`, {
            method: "PUT",
            body: JSON.stringify(payload),
          });
        }
        router.push("/admin/projects");
        router.refresh();
      } catch (err) {
        setError((err as Error).message);
        setSaving(false);
      }
    },
    [form, mode, rawId, router],
  );

  const handleDelete = useCallback(async () => {
    if (mode !== "edit" || !rawId) return;
    if (!window.confirm("Delete this project? This cannot be undone.")) return;
    setDeleting(true);
    setError("");
    try {
      await adminFetch(`/projects/${rawId}`, { method: "DELETE" });
      router.push("/admin/projects");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setDeleting(false);
    }
  }, [mode, rawId, router]);

  const busy = saving || deleting;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/projects"
          className="flex items-center gap-2 text-[0.65rem] font-medium text-white/60 hover:text-white transition-colors"
        >
          <ArrowRight className="h-3 w-3" /> Back to projects
        </Link>
        <div className="flex gap-2">
          <Link
            href="/admin/projects"
            className="h-10 px-4 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm font-medium text-white/60 hover:bg-white/[0.05] transition-colors flex items-center"
          >
            Cancel
          </Link>
          <button
            type="button"
            onClick={() => void handleSubmit("draft")}
            disabled={busy}
            className="h-10 px-4 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm font-medium text-white/80 hover:bg-white/[0.05] transition-colors disabled:opacity-50"
          >
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => void handleSubmit("published")}
            disabled={busy}
            className="h-10 px-4 rounded-xl border border-violet-500/30 bg-gradient-to-r from-violet-500 to-indigo-500 text-sm font-medium text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Publish
          </button>
        </div>
      </div>

      {error ? (
        <div className="alert alert-error flex items-center gap-2">{error}</div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
            <h2 className="font-display text-sm font-bold tracking-[-0.02em] text-white mb-5">
              {mode === "create" ? "New Project" : "Edit Project"}
            </h2>

            {loading ? (
              <p className="text-[0.65rem] text-white/40">Loading project…</p>
            ) : (
              <form
                id="project-form"
                className="space-y-5"
                onSubmit={(event) => event.preventDefault()}
              >
                <div className="field">
                  <label className="label">Project Title</label>
                  <input
                    className="input w-full"
                    placeholder="Enter project title"
                    required
                    maxLength={200}
                    value={form.title}
                    onChange={(event) => update("title", event.target.value)}
                  />
                </div>

                <div className="field">
                  <label className="label">Slug</label>
                  <input
                    className="input w-full font-mono text-sm"
                    placeholder="ai-sentiment-analyzer"
                    maxLength={180}
                    value={form.slug}
                    onChange={(event) => update("slug", event.target.value)}
                  />
                  <p className="mt-1 text-[0.58rem] text-white/30">
                    Leave empty to generate from the title. Lowercase letters, numbers and hyphens only.
                  </p>
                </div>

                <div className="field">
                  <label className="label">Summary</label>
                  <input
                    className="input w-full"
                    placeholder="Brief project summary"
                    maxLength={600}
                    value={form.summary}
                    onChange={(event) => update("summary", event.target.value)}
                  />
                </div>

                <div className="field">
                  <label className="label">Description (Markdown)</label>
                  <textarea
                    className="textarea w-full"
                    rows={6}
                    placeholder="Describe your project…"
                    maxLength={20000}
                    value={form.description}
                    onChange={(event) => update("description", event.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="field">
                    <label className="label">Category</label>
                    <input
                      className="input w-full"
                      placeholder="e.g. AI / ML"
                      maxLength={100}
                      value={form.category}
                      onChange={(event) => update("category", event.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label className="label">Year</label>
                    <input
                      className="input w-full"
                      placeholder="2026"
                      maxLength={20}
                      value={form.year}
                      onChange={(event) => update("year", event.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label className="label">Sort Order</label>
                    <input
                      className="input w-full"
                      type="number"
                      placeholder="0"
                      value={form.sortOrder}
                      onChange={(event) => update("sortOrder", event.target.value)}
                    />
                  </div>
                </div>

                <div className="field">
                  <label className="label">Tech Stack (comma separated)</label>
                  <input
                    className="input w-full font-mono text-sm"
                    placeholder="React, Next.js, PostgreSQL"
                    value={form.techStack}
                    onChange={(event) => update("techStack", event.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="field">
                    <label className="label">GitHub URL</label>
                    <input
                      className="input w-full"
                      placeholder="https://github.com/..."
                      value={form.githubUrl}
                      onChange={(event) => update("githubUrl", event.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label className="label">Live URL</label>
                    <input
                      className="input w-full"
                      placeholder="https://..."
                      value={form.liveUrl}
                      onChange={(event) => update("liveUrl", event.target.value)}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="rounded border-white/[0.2] bg-[#0a0f22] text-violet-500 focus:ring-violet-500"
                      checked={form.featured}
                      onChange={(event) => update("featured", event.target.checked)}
                    />
                    Featured project
                  </label>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
            <h2 className="font-display text-sm font-bold tracking-[-0.02em] text-white mb-4">
              Media
            </h2>

            <div className="space-y-4">
              <div className="field">
                <label className="label">Thumbnail Media ID</label>
                <input
                  className="input w-full"
                  placeholder="UUID or leave empty"
                  value={form.thumbnailId}
                  onChange={(event) => update("thumbnailId", event.target.value)}
                />
              </div>

              <div className="field">
                <label className="label">Screenshot Media IDs (comma separated)</label>
                <input
                  className="input w-full font-mono text-sm"
                  placeholder="UUID1, UUID2, UUID3"
                  value={form.screenshots}
                  onChange={(event) => update("screenshots", event.target.value)}
                />
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              <Link
                href="/admin/media"
                className="flex-1 h-10 rounded-xl border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-sm font-medium text-white/60 hover:text-white transition-colors"
              >
                Upload Media
              </Link>
            </div>
          </div>

          {mode === "edit" ? (
            <div className="mt-5 rounded-2xl border border-rose-500/20 bg-rose-500/[0.04] p-5">
              <h2 className="font-display text-sm font-bold tracking-[-0.02em] text-white mb-2">
                Danger Zone
              </h2>
              <p className="text-[0.6rem] text-white/40 mb-4">
                Deleting a project cannot be undone.
              </p>
              <button
                type="button"
                onClick={handleDelete}
                disabled={busy}
                className="w-full h-10 rounded-xl border border-rose-400/30 bg-rose-500/10 text-sm font-medium text-rose-300 hover:bg-rose-500/20 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Delete Project
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
