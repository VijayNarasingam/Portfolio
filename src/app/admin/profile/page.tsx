"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { mediaUrl } from "@/lib/utils";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
            Profile Management
          </h1>
          <p className="text-[0.6rem] text-white/40">Manage your profile content</p>
        </div>
        <Link href="/admin/publish" className="text-[0.58rem] text-violet-300 flex items-center gap-1 hover:text-violet-200">
          Publish Now <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
        <form className="space-y-5">
          <div className="field">
            <label className="label">Name</label>
            <input className="input w-full" value="Vijay Narasingam" required />
          </div>

          <div className="field">
            <label className="label">Professional Title</label>
            <input className="input w-full" value="Full Stack Developer" required />
          </div>

          <div className="field">
            <label className="label">Introduction</label>
            <textarea className="textarea w-full" rows={3}>I build modern, scalable and interactive web experiences with a passion for technology and innovation.</textarea>
          </div>

          <div className="field">
            <label className="label">About Me</label>
            <textarea className="textarea w-full" rows={6}>
I&apos;m Vijay Narasingam, a full stack developer working where design meets code. I build responsive, user-focused web experiences end to end &mdash; from clean information architecture and modern interface design to the code that makes them work.
</textarea>
          </div>

          <div className="field">
            <label className="label">Background</label>
            <textarea className="textarea w-full" rows={4}>
I work across the stack: React interfaces on the front, Node and Java services behind them, and relational databases underneath.
            </textarea>
          </div>

          <div className="field">
            <label className="label">Career Goals</label>
            <textarea className="textarea w-full" rows={3}>
To keep building products where thoughtful design and solid engineering meet — with a focus on performance, accessibility and real-world usefulness.
            </textarea>
          </div>

          <div className="field">
            <label className="label">Interests (comma separated)</label>
            <input className="input w-full" value="Interface systems, 3D on the web, Performance, Accessibility, Developer tooling, AI-assisted products" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="field">
              <label className="label">Avatar Media ID</label>
              <input className="input w-full" placeholder="Media UUID" />
              {mediaUrl(null) && (
                <Image
                  src={mediaUrl(null) ?? ""}
                  alt="Avatar"
                  className="mt-2 h-16 w-16 rounded-xl object-cover border border-white/[0.1]"
                  unoptimized
                />
              )}
            </div>
            <div className="field">
              <label className="label">About Image Media ID</label>
              <input className="input w-full" placeholder="Media UUID" />
              <Image
                src="/api/media/placeholder"
                alt="About"
                className="mt-2 h-16 w-16 rounded-xl object-cover border border-white/[0.1]"
                unoptimized
              />
            </div>
          </div>

          <div className="field">
            <label className="label">Resume URL</label>
            <input className="input w-full" value="/resume" placeholder="/resume or https://..." />
          </div>

          <div className="field">
            <label className="label">Profile Info (label | value pairs)</label>
            <div className="grid gap-2">
              {[
                { label: "Focus", value: "Full stack product engineering" },
                { label: "Based in", value: "Krishnagiri, Tamil Nadu, India" },
                { label: "Working style", value: "Design-minded, detail-oriented" },
                { label: "Availability", value: "Open to full-time roles and considered freelance work" },
              ].map((item, i) => (
                <div key={i} className="flex gap-2">
                  <input className="input flex-1" value={item.label} />
                  <input className="input flex-1" value={item.value} />
                  <button
                    type="button"
                    className="h-9 w-9 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/50 hover:text-rose-400 hover:border-rose-400/40"
                  >
                    <span className="h-3 w-3" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="flex items-center gap-1 text-[0.6rem] font-medium text-violet-300 hover:text-violet-200 transition-colors"
              >
                <span className="h-3 w-3" />
                Add Row
              </button>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button
              className="h-10 px-4 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm font-medium text-white/60 hover:text-white transition-colors"
            >
              Save Draft
            </button>
            <Link href="/admin/publish" className="h-10 px-4 rounded-xl border border-violet-500/30 bg-gradient-to-r from-violet-500 to-indigo-500 text-sm font-medium text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] text-center">
              Publish Now
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
