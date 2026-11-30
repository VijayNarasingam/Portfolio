"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import type { SiteSettings } from "@/lib/content/types";
import { DEFAULT_SETTINGS } from "@/lib/content/defaults";
import { adminFetch, json } from "../api";

export default function SettingsPage() {
  const [form, setForm] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let cancelled = false;
    json<{ draft: SiteSettings }>("/api/admin/settings")
      .then((data) => {
        if (!cancelled) setForm(data.draft);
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
      const payload: SiteSettings = {
        ...form,
        hero: {
          ...form.hero,
          avatarMediaId: form.hero.avatarMediaId?.trim() || null,
          backgroundMediaId: form.hero.backgroundMediaId?.trim() || null,
        },
      };
      const res = await adminFetch<{ draft: SiteSettings }>("/settings", {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      setForm(res.draft);
      setNotice("Settings draft saved. Publish when ready to update the live site.");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
            Website Settings
          </h1>
          <p className="text-[0.65rem] text-white/40">Configure your site settings draft</p>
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
          <p className="text-xs text-white/40">Loading settings…</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="field">
              <label className="label">Site Name</label>
              <input
                className="input w-full"
                value={form.siteName}
                onChange={(e) => setForm({ ...form, siteName: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label className="label">SEO Title</label>
              <input
                className="input w-full"
                value={form.seoTitle}
                onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label className="label">SEO Description</label>
              <input
                className="input w-full"
                value={form.seoDescription}
                onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
                required
              />
            </div>

            <h3 className="pt-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-violet-300/60">
              Hero
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field">
                <label className="label">Eyebrow</label>
                <input
                  className="input w-full"
                  value={form.hero.eyebrow}
                  onChange={(e) =>
                    setForm({ ...form, hero: { ...form.hero, eyebrow: e.target.value } })
                  }
                />
              </div>
              <div className="field">
                <label className="label">Badge</label>
                <input
                  className="input w-full"
                  value={form.hero.badge}
                  onChange={(e) =>
                    setForm({ ...form, hero: { ...form.hero, badge: e.target.value } })
                  }
                />
              </div>
              <div className="field">
                <label className="label">Primary CTA</label>
                <input
                  className="input w-full"
                  value={form.hero.primaryCta}
                  onChange={(e) =>
                    setForm({ ...form, hero: { ...form.hero, primaryCta: e.target.value } })
                  }
                  required
                />
              </div>
              <div className="field">
                <label className="label">Secondary CTA (Watch Intro)</label>
                <input
                  className="input w-full"
                  value={form.hero.secondaryCta}
                  onChange={(e) =>
                    setForm({ ...form, hero: { ...form.hero, secondaryCta: e.target.value } })
                  }
                />
              </div>
              <div className="field">
                <label className="label">Contact CTA</label>
                <input
                  className="input w-full"
                  value={form.hero.contactCta}
                  onChange={(e) =>
                    setForm({ ...form, hero: { ...form.hero, contactCta: e.target.value } })
                  }
                  required
                />
              </div>
              <div className="field">
                <label className="label">Avatar Mode</label>
                <select
                  className="select w-full"
                  value={form.hero.avatarMode}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      hero: {
                        ...form.hero,
                        avatarMode: e.target.value as "procedural" | "glb",
                      },
                    })
                  }
                >
                  <option value="procedural">Procedural</option>
                  <option value="glb">GLB Model</option>
                </select>
              </div>
            </div>

            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              {[
                { key: "show3d" as const, label: "Show 3D" },
                { key: "particles" as const, label: "Particles" },
                { key: "floatingIcons" as const, label: "Floating Icons" },
                { key: "autoRotate" as const, label: "Auto Rotate" },
                { key: "scrollAnimation" as const, label: "Scroll Animation" },
              ].map((item) => (
                <label key={item.key} className="flex cursor-pointer items-center gap-2 text-sm text-white/80">
                  <input
                    type="checkbox"
                    className="rounded border-white/[0.2] bg-[#0a0f22] text-violet-500 focus:ring-violet-500"
                    checked={form.hero[item.key]}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hero: { ...form.hero, [item.key]: e.target.checked },
                      })
                    }
                  />
                  {item.label}
                </label>
              ))}
            </div>

            <div className="field">
              <label className="label">Avatar Media ID (for GLB mode)</label>
              <input
                className="input w-full font-mono text-xs"
                placeholder="Media UUID"
                value={form.hero.avatarMediaId ?? ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    hero: { ...form.hero, avatarMediaId: e.target.value || null },
                  })
                }
              />
            </div>

            <h3 className="pt-4 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-violet-300/60">
              Contact
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field">
                <label className="label">Email</label>
                <input
                  className="input w-full"
                  type="email"
                  value={form.contact.email}
                  onChange={(e) =>
                    setForm({ ...form, contact: { ...form.contact, email: e.target.value } })
                  }
                  required
                />
              </div>
              <div className="field">
                <label className="label">Phone</label>
                <input
                  className="input w-full"
                  value={form.contact.phone}
                  onChange={(e) =>
                    setForm({ ...form, contact: { ...form.contact, phone: e.target.value } })
                  }
                />
              </div>
              <div className="field">
                <label className="label">Location</label>
                <input
                  className="input w-full"
                  value={form.contact.location}
                  onChange={(e) =>
                    setForm({ ...form, contact: { ...form.contact, location: e.target.value } })
                  }
                />
              </div>
              <div className="field">
                <label className="label">Availability</label>
                <input
                  className="input w-full"
                  value={form.contact.availability}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      contact: { ...form.contact, availability: e.target.value },
                    })
                  }
                />
              </div>
              <div className="field">
                <label className="label">Response Time</label>
                <input
                  className="input w-full"
                  value={form.contact.responseTime}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      contact: { ...form.contact, responseTime: e.target.value },
                    })
                  }
                />
              </div>
              <div className="field">
                <label className="label">Success Message</label>
                <input
                  className="input w-full"
                  value={form.contact.successMessage}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      contact: { ...form.contact, successMessage: e.target.value },
                    })
                  }
                />
              </div>
            </div>

            <h3 className="pt-4 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-violet-300/60">
              Footer
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field">
                <label className="label">Tagline</label>
                <input
                  className="input w-full"
                  value={form.footer.tagline}
                  onChange={(e) =>
                    setForm({ ...form, footer: { ...form.footer, tagline: e.target.value } })
                  }
                />
              </div>
              <div className="field">
                <label className="label">Copyright</label>
                <input
                  className="input w-full"
                  value={form.footer.copyright}
                  onChange={(e) =>
                    setForm({ ...form, footer: { ...form.footer, copyright: e.target.value } })
                  }
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <button type="submit" disabled={saving} className="btn btn-primary btn-sm">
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
