"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { adminFetch, json } from "../../api";

interface ExperienceRecord {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  companyLogoId: string | null;
  companyImageId: string | null;
  status: "draft" | "published";
  sortOrder: number;
}

interface FormState {
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
  responsibilities: string;
  technologies: string;
  companyLogoId: string;
  companyImageId: string;
  status: "draft" | "published";
  sortOrder: string;
}

const EMPTY_FORM: FormState = {
  company: "",
  role: "",
  location: "",
  startDate: "",
  endDate: "",
  isCurrent: false,
  description: "",
  responsibilities: "",
  technologies: "",
  companyLogoId: "",
  companyImageId: "",
  status: "draft",
  sortOrder: "0",
};

function toForm(record: ExperienceRecord): FormState {
  return {
    company: record.company,
    role: record.role,
    location: record.location,
    startDate: record.startDate,
    endDate: record.endDate,
    isCurrent: record.isCurrent,
    description: record.description,
    responsibilities: record.responsibilities.join("\n"),
    technologies: record.technologies.join(", "),
    companyLogoId: record.companyLogoId ?? "",
    companyImageId: record.companyImageId ?? "",
    status: record.status,
    sortOrder: String(record.sortOrder ?? 0),
  };
}

function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((item) => item.replace(/^[•\-\s]+/, "").trim())
    .filter(Boolean);
}

function splitList(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function ExperienceFormPage() {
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
        const data = await json<{ experiences: ExperienceRecord[] }>(
          "/api/admin/experiences",
        );
        const record = data.experiences.find((item) => item.id === rawId);
        if (!record) throw new Error("Experience entry not found.");
        if (!cancelled) setForm(toForm(record));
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
          company: form.company,
          role: form.role,
          location: form.location,
          startDate: form.startDate,
          endDate: form.endDate,
          isCurrent: form.isCurrent,
          description: form.description,
          responsibilities: splitLines(form.responsibilities),
          technologies: splitList(form.technologies),
          companyLogoId: form.companyLogoId.trim() || null,
          companyImageId: form.companyImageId.trim() || null,
          status,
          sortOrder: Number(form.sortOrder) || 0,
        };

        if (mode === "create") {
          await adminFetch("/experiences", {
            method: "POST",
            body: JSON.stringify(payload),
          });
        } else {
          await adminFetch(`/experiences/${rawId}`, {
            method: "PUT",
            body: JSON.stringify(payload),
          });
        }
        router.push("/admin/experiences");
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
    if (!window.confirm("Delete this experience entry? This cannot be undone.")) return;
    setDeleting(true);
    setError("");
    try {
      await adminFetch(`/experiences/${rawId}`, { method: "DELETE" });
      router.push("/admin/experiences");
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
          href="/admin/experiences"
          className="flex items-center gap-2 text-[0.65rem] font-medium text-white/60 hover:text-white transition-colors"
        >
          <ArrowRight className="h-3 w-3" /> Back to experience
        </Link>
        <div className="flex gap-2">
          <Link
            href="/admin/experiences"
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

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
        <h2 className="font-display text-sm font-bold tracking-[-0.02em] text-white mb-5">
          {mode === "create" ? "New Experience Entry" : "Edit Experience Entry"}
        </h2>

        {loading ? (
          <p className="text-[0.65rem] text-white/40">Loading experience…</p>
        ) : (
          <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
            <div className="field">
              <label className="label">Company Name</label>
              <input
                className="input w-full"
                placeholder="e.g. Main Motive LLP"
                required
                maxLength={200}
                value={form.company}
                onChange={(event) => update("company", event.target.value)}
              />
            </div>

            <div className="field">
              <label className="label">Role / Designation</label>
              <input
                className="input w-full"
                placeholder="e.g. Full Stack Developer"
                required
                maxLength={200}
                value={form.role}
                onChange={(event) => update("role", event.target.value)}
              />
            </div>

            <div className="field">
              <label className="label">Location</label>
              <input
                className="input w-full"
                placeholder="e.g. Krishnagiri, Tamil Nadu"
                maxLength={160}
                value={form.location}
                onChange={(event) => update("location", event.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field">
                <label className="label">Start Date</label>
                <input
                  className="input w-full"
                  placeholder="e.g. 2023-01"
                  required
                  maxLength={40}
                  value={form.startDate}
                  onChange={(event) => update("startDate", event.target.value)}
                />
              </div>
              <div className="field">
                <label className="label">End Date</label>
                <input
                  className="input w-full"
                  placeholder="Leave empty if current"
                  maxLength={40}
                  value={form.endDate}
                  onChange={(event) => update("endDate", event.target.value)}
                />
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="rounded border-white/[0.2] bg-[#0a0f22] text-violet-500 focus:ring-violet-500"
                checked={form.isCurrent}
                onChange={(event) => update("isCurrent", event.target.checked)}
              />
              Current position
            </label>

            <div className="field">
              <label className="label">Description</label>
              <textarea
                className="textarea w-full"
                rows={4}
                placeholder="Describe your role and responsibilities…"
                maxLength={8000}
                value={form.description}
                onChange={(event) => update("description", event.target.value)}
              />
            </div>

            <div className="field">
              <label className="label">Responsibilities (one per line)</label>
              <textarea
                className="textarea w-full font-mono text-sm"
                rows={5}
                placeholder={"Developed scalable web applications\nWorked on modern technologies"}
                value={form.responsibilities}
                onChange={(event) => update("responsibilities", event.target.value)}
              />
            </div>

            <div className="field">
              <label className="label">Technologies (comma separated)</label>
              <input
                className="input w-full font-mono text-sm"
                placeholder="React, Next.js, Node.js, PostgreSQL"
                value={form.technologies}
                onChange={(event) => update("technologies", event.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field">
                <label className="label">Company Logo Media ID</label>
                <input
                  className="input w-full"
                  placeholder="UUID"
                  value={form.companyLogoId}
                  onChange={(event) => update("companyLogoId", event.target.value)}
                />
              </div>
              <div className="field">
                <label className="label">Company Image Media ID</label>
                <input
                  className="input w-full"
                  placeholder="UUID"
                  value={form.companyImageId}
                  onChange={(event) => update("companyImageId", event.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field">
                <label className="label">Status</label>
                <select
                  className="input w-full"
                  value={form.status}
                  onChange={(event) =>
                    update("status", event.target.value as "draft" | "published")
                  }
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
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
          </form>
        )}
      </div>

      {mode === "edit" ? (
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.04] p-5">
          <h2 className="font-display text-sm font-bold tracking-[-0.02em] text-white mb-2">
            Danger Zone
          </h2>
          <p className="text-[0.6rem] text-white/40 mb-4">
            Deleting an experience entry cannot be undone.
          </p>
          <button
            type="button"
            onClick={handleDelete}
            disabled={busy}
            className="h-10 px-4 rounded-xl border border-rose-400/30 bg-rose-500/10 text-sm font-medium text-rose-300 hover:bg-rose-500/20 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Delete Entry
          </button>
        </div>
      ) : null}
    </div>
  );
}
