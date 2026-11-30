"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, Plus, Trash2 } from "lucide-react";
import type { ProfileContent } from "@/lib/content/types";
import { DEFAULT_PROFILE } from "@/lib/content/defaults";
import { mediaUrl } from "@/lib/utils";
import { adminFetch, json } from "../api";

export default function ProfilePage() {
  const [form, setForm] = useState<ProfileContent>(DEFAULT_PROFILE);
  const [interestsText, setInterestsText] = useState(DEFAULT_PROFILE.interests.join(", "));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let cancelled = false;
    json<{ draft: ProfileContent }>("/api/admin/profile")
      .then((data) => {
        if (cancelled) return;
        setForm(data.draft);
        setInterestsText((data.draft.interests ?? []).join(", "));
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

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const payload: ProfileContent = {
        ...form,
        avatarMediaId: form.avatarMediaId?.trim() || null,
        aboutImageMediaId: form.aboutImageMediaId?.trim() || null,
        interests: interestsText
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        profileInfo: form.profileInfo.filter(
          (row) => row.label.trim() && row.value.trim(),
        ),
      };
      const res = await adminFetch<{ draft: ProfileContent }>("/profile", {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      setForm(res.draft);
      setInterestsText(res.draft.interests.join(", "));
      setNotice("Draft saved. Publish when you are ready to make changes live.");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  const avatarSrc = mediaUrl(form.avatarMediaId);
  const aboutSrc = mediaUrl(form.aboutImageMediaId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
            Profile Management
          </h1>
          <p className="text-[0.6rem] text-white/40">Manage your profile draft content</p>
        </div>
        <Link
          href="/admin/publish"
          className="flex items-center gap-1 text-[0.65rem] text-violet-300 hover:text-violet-200"
        >
          Publish Now <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {error ? <div className="alert alert-error">{error}</div> : null}
      {notice ? <div className="alert alert-success">{notice}</div> : null}

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
        {loading ? (
          <p className="text-xs text-white/40">Loading profile…</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="field">
                <label className="label">Full Name</label>
                <input
                  className="input w-full"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  maxLength={120}
                />
              </div>
              <div className="field">
                <label className="label">First Name</label>
                <input
                  className="input w-full"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  required
                  maxLength={80}
                />
              </div>
              <div className="field">
                <label className="label">Initials</label>
                <input
                  className="input w-full"
                  value={form.initials}
                  onChange={(e) => setForm({ ...form, initials: e.target.value })}
                  required
                  maxLength={4}
                />
              </div>
            </div>

            <div className="field">
              <label className="label">Professional Title</label>
              <input
                className="input w-full"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                maxLength={120}
              />
            </div>

            <div className="field">
              <label className="label">Introduction</label>
              <textarea
                className="textarea w-full"
                rows={3}
                value={form.intro}
                onChange={(e) => setForm({ ...form, intro: e.target.value })}
                required
                maxLength={1000}
              />
            </div>

            <div className="field">
              <label className="label">About Me (Markdown)</label>
              <textarea
                className="textarea w-full"
                rows={6}
                value={form.about}
                onChange={(e) => setForm({ ...form, about: e.target.value })}
                required
                maxLength={8000}
              />
            </div>

            <div className="field">
              <label className="label">Background</label>
              <textarea
                className="textarea w-full"
                rows={4}
                value={form.background}
                onChange={(e) => setForm({ ...form, background: e.target.value })}
                maxLength={8000}
              />
            </div>

            <div className="field">
              <label className="label">Career Goals</label>
              <textarea
                className="textarea w-full"
                rows={3}
                value={form.careerGoals}
                onChange={(e) => setForm({ ...form, careerGoals: e.target.value })}
                maxLength={2000}
              />
            </div>

            <div className="field">
              <label className="label">Interests (comma separated)</label>
              <input
                className="input w-full"
                value={interestsText}
                onChange={(e) => setInterestsText(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field">
                <label className="label">Avatar Media ID</label>
                <input
                  className="input w-full font-mono text-xs"
                  placeholder="Media UUID"
                  value={form.avatarMediaId ?? ""}
                  onChange={(e) => setForm({ ...form, avatarMediaId: e.target.value || null })}
                />
                {avatarSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarSrc}
                    alt="Avatar preview"
                    className="mt-2 h-16 w-16 rounded-xl border border-white/[0.1] object-cover"
                  />
                ) : null}
              </div>
              <div className="field">
                <label className="label">About Image Media ID</label>
                <input
                  className="input w-full font-mono text-xs"
                  placeholder="Media UUID"
                  value={form.aboutImageMediaId ?? ""}
                  onChange={(e) =>
                    setForm({ ...form, aboutImageMediaId: e.target.value || null })
                  }
                />
                {aboutSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={aboutSrc}
                    alt="About portrait preview"
                    className="mt-2 h-16 w-16 rounded-xl border border-white/[0.1] object-cover"
                  />
                ) : null}
              </div>
            </div>

            <div className="field">
              <label className="label">Resume URL</label>
              <input
                className="input w-full"
                value={form.resumeUrl}
                onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
                placeholder="/resume or https://..."
              />
            </div>

            <div className="field">
              <label className="label">Profile Info (label | value pairs)</label>
              <div className="grid gap-2">
                {form.profileInfo.map((item, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      className="input flex-1"
                      placeholder="Label"
                      value={item.label}
                      onChange={(e) => {
                        const next = [...form.profileInfo];
                        next[i] = { ...next[i], label: e.target.value };
                        setForm({ ...form, profileInfo: next });
                      }}
                    />
                    <input
                      className="input flex-1"
                      placeholder="Value"
                      value={item.value}
                      onChange={(e) => {
                        const next = [...form.profileInfo];
                        next[i] = { ...next[i], value: e.target.value };
                        setForm({ ...form, profileInfo: next });
                      }}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          profileInfo: form.profileInfo.filter((_, index) => index !== i),
                        })
                      }
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-white/50 hover:border-rose-400/40 hover:text-rose-400"
                      aria-label="Remove row"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
                {form.profileInfo.length < 12 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        profileInfo: [...form.profileInfo, { label: "", value: "" }],
                      })
                    }
                    className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-violet-300 hover:text-violet-200"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Row
                  </button>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <button
                type="submit"
                disabled={saving}
                className="btn btn-primary btn-sm"
              >
                {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                {saving ? "Saving…" : "Save Draft"}
              </button>
              <Link href="/admin/publish" className="btn btn-secondary btn-sm">
                Publish Changes
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
