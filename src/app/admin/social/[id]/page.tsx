"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { adminFetch, json } from "../../api";

interface SocialLinkRecord {
  id: string;
  platform: string;
  label: string;
  url: string;
  icon: string;
  status: "draft" | "published";
  sortOrder: number;
}

interface FormState {
  platform: string;
  label: string;
  url: string;
  icon: string;
  status: "draft" | "published";
  sortOrder: string;
}

const EMPTY_FORM: FormState = {
  platform: "",
  label: "",
  url: "",
  icon: "link",
  status: "published",
  sortOrder: "0",
};

function toForm(record: SocialLinkRecord): FormState {
  return {
    platform: record.platform,
    label: record.label,
    url: record.url,
    icon: record.icon,
    status: record.status,
    sortOrder: String(record.sortOrder ?? 0),
  };
}

export default function SocialLinkFormPage() {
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
        const data = await json<{ socialLinks: SocialLinkRecord[] }>(
          "/api/admin/social-links",
        );
        const record = data.socialLinks.find((item) => item.id === rawId);
        if (!record) throw new Error("Social link not found.");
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
          platform: form.platform,
          label: form.label,
          url: form.url.trim(),
          icon: form.icon.trim() || "link",
          status,
          sortOrder: Number(form.sortOrder) || 0,
        };

        if (mode === "create") {
          await adminFetch("/social-links", {
            method: "POST",
            body: JSON.stringify(payload),
          });
        } else {
          await adminFetch(`/social-links/${rawId}`, {
            method: "PUT",
            body: JSON.stringify(payload),
          });
        }
        router.push("/admin/social");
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
    if (!window.confirm("Delete this social link? This cannot be undone.")) return;
    setDeleting(true);
    setError("");
    try {
      await adminFetch(`/social-links/${rawId}`, { method: "DELETE" });
      router.push("/admin/social");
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
          href="/admin/social"
          className="flex items-center gap-2 text-[0.65rem] font-medium text-white/60 hover:text-white transition-colors"
        >
          <ArrowRight className="h-3 w-3" /> Back to social links
        </Link>
        <div className="flex gap-2">
          <Link
            href="/admin/social"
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
          {mode === "create" ? "New Social Link" : "Edit Social Link"}
        </h2>

        {loading ? (
          <p className="text-[0.65rem] text-white/40">Loading social link…</p>
        ) : (
          <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
            <div className="field">
              <label className="label">Platform</label>
              <input
                className="input w-full"
                placeholder="e.g. GitHub"
                required
                maxLength={80}
                value={form.platform}
                onChange={(event) => update("platform", event.target.value)}
              />
            </div>

            <div className="field">
              <label className="label">Label</label>
              <input
                className="input w-full"
                placeholder="e.g. My GitHub profile"
                required
                maxLength={120}
                value={form.label}
                onChange={(event) => update("label", event.target.value)}
              />
            </div>

            <div className="field">
              <label className="label">URL</label>
              <input
                className="input w-full"
                placeholder="https://github.com/username"
                required
                maxLength={2048}
                value={form.url}
                onChange={(event) => update("url", event.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field">
                <label className="label">Icon</label>
                <input
                  className="input w-full"
                  placeholder="e.g. github"
                  maxLength={80}
                  value={form.icon}
                  onChange={(event) => update("icon", event.target.value)}
                />
              </div>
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
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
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
            Deleting a social link cannot be undone.
          </p>
          <button
            type="button"
            onClick={handleDelete}
            disabled={busy}
            className="h-10 px-4 rounded-xl border border-rose-400/30 bg-rose-500/10 text-sm font-medium text-rose-300 hover:bg-rose-500/20 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Delete Link
          </button>
        </div>
      ) : null}
    </div>
  );
}
