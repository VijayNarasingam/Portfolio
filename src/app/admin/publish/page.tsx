"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2, Rocket } from "lucide-react";
import { adminFetch } from "../api";

type Scope = "all" | "profile" | "settings";

export default function PublishPage() {
  const [scope, setScope] = useState<Scope>("all");
  const [publishing, setPublishing] = useState(false);
  const [error, setError] = useState("");
  const [publishedAt, setPublishedAt] = useState("");

  async function handlePublish(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPublishing(true);
    setError("");
    setPublishedAt("");
    try {
      const res = await adminFetch<{ ok: boolean; publishedAt: string }>("/publish", {
        method: "POST",
        body: JSON.stringify({ scope }),
      });
      setPublishedAt(res.publishedAt);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setPublishing(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
            Publish Drafts
          </h1>
          <p className="text-[0.65rem] text-white/40">
            Push draft changes from the admin dashboard to the live website.
          </p>
        </div>
        <Link
          href="/admin"
          className="flex items-center gap-2 text-xs font-medium text-white/60 transition-colors hover:text-white"
        >
          <ArrowRight className="h-3 w-3" /> Back to dashboard
        </Link>
      </div>

      {error ? <div className="alert alert-error">{error}</div> : null}
      {publishedAt ? (
        <div className="alert alert-success">
          Published ({scope}) at {new Date(publishedAt).toLocaleString()}.
        </div>
      ) : null}

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
        <div className="mb-4 flex items-center gap-3">
          <Rocket className="h-5 w-5 text-violet-300" />
          <h2 className="font-display text-xl font-bold tracking-[-0.03em] text-white">
            Publish Drafts
          </h2>
        </div>
        <p className="mb-6 text-sm text-white/45">
          Select what content to publish to the live website.
        </p>

        <form onSubmit={handlePublish} className="space-y-4">
          <div className="field">
            <span className="label">Publish Scope</span>
            <div className="grid gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-sm text-white/80">
              <label className="flex cursor-pointer items-center gap-2.5">
                <input
                  type="radio"
                  name="scope"
                  value="all"
                  checked={scope === "all"}
                  onChange={() => setScope("all")}
                  className="text-violet-500 focus:ring-violet-500"
                />
                All content (profile, settings, projects, experience, skills, social, services)
              </label>
              <label className="flex cursor-pointer items-center gap-2.5">
                <input
                  type="radio"
                  name="scope"
                  value="profile"
                  checked={scope === "profile"}
                  onChange={() => setScope("profile")}
                  className="text-violet-500 focus:ring-violet-500"
                />
                Profile only
              </label>
              <label className="flex cursor-pointer items-center gap-2.5">
                <input
                  type="radio"
                  name="scope"
                  value="settings"
                  checked={scope === "settings"}
                  onChange={() => setScope("settings")}
                  className="text-violet-500 focus:ring-violet-500"
                />
                Site settings only
              </label>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={publishing}
              className="btn btn-primary w-full"
            >
              {publishing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Rocket className="h-4 w-4" />
              )}
              {publishing ? "Publishing…" : "Publish Now"}
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
        <h3 className="mb-4 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-violet-300/60">
          What Gets Published
        </h3>
        <div className="space-y-3 text-sm">
          {[
            { title: "Profile", desc: "Name, title, about, background, interests, images." },
            { title: "Site Settings", desc: "SEO, hero, contact, footer, section visibility/order, animations." },
            { title: "Projects", desc: "All draft projects become published." },
            { title: "Experience", desc: "All draft experience entries become published." },
            { title: "Skills, Social Links, Services", desc: "All draft entries become published." },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
              <div>
                <span className="font-semibold text-white">{item.title}</span>
                <p className="mt-0.5 text-xs text-white/40">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
