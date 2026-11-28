"use client";

import Link from "next/link";
import { ArrowRight, Rocket, CheckCircle2 } from "lucide-react";

export default function PublishPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
            Publish Drafts
          </h1>
          <p className="text-[0.6rem] text-white/40">
            Push draft changes from the admin dashboard to the live website.
            Published content becomes visible to all visitors immediately.
          </p>
        </div>
        <Link
          href="/admin"
          className="flex items-center gap-2 text-[0.65rem] font-medium text-white/60 hover:text-white transition-colors"
        >
          <ArrowRight className="h-3 w-3" /> Back to dashboard
        </Link>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
        <div className="flex items-center gap-3 mb-4">
          <Rocket className="h-5 w-5 text-violet-300" />
          <h2 className="font-display text-xl font-bold tracking-[-0.03em] text-white">
            Publish Drafts
          </h2>
        </div>
        <p className="text-sm text-white/40 mb-6">
          Select what content to publish to the live website.
        </p>

        <form className="space-y-4">
          <div className="field">
            <span className="label">Publish Scope</span>
            <div className="grid gap-2 p-3 rounded-xl border border-white/[0.08] bg-white/[0.02]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="scope"
                  value="all"
                  defaultChecked
                  className="rounded border-white/[0.2] bg-[#0a0f22] text-violet-500 focus:ring-violet-500"
                />
                All content (profile, settings, projects, experience, skills, social, services)
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="scope"
                  value="profile"
                  className="rounded border-white/[0.2] bg-[#0a0f22] text-violet-500 focus:ring-violet-500"
                />
                Profile only
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="scope"
                  value="settings"
                  className="rounded border-white/[0.2] bg-[#0a0f22] text-violet-500 focus:ring-violet-500"
                />
                Site settings only
              </label>
            </div>
          </div>

          <div className="pt-4">
            <button
              className="w-full h-11 rounded-xl border border-violet-500/30 bg-gradient-to-r from-violet-500 to-indigo-500 text-sm font-medium text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
            >
              <Rocket className="h-4 w-4" />
              Publish Now
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
        <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-violet-300/60 mb-4">
          What Gets Published
        </h3>
        <div className="space-y-3">
          {[
            { title: "Profile", desc: "Name, title, about, background, interests, images." },
            { title: "Site Settings", desc: "SEO, hero, contact, footer, section visibility/order, animations." },
            { title: "Projects", desc: "All draft projects become published." },
            { title: "Experience", desc: "All draft experience entries become published." },
            { title: "Skills, Social Links, Services", desc: "All draft entries become published." },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-emerald-300" />
              <div>
                <span className="font-semibold text-white">{item.title}</span>
                <p className="mt-0.5 text-[0.65rem] text-white/40">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
