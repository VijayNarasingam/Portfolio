"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
            Website Settings
          </h1>
          <p className="text-[0.6rem] text-white/40">Configure your site settings</p>
        </div>
        <Link href="/admin/publish" className="text-[0.58rem] text-violet-300 flex items-center gap-1 hover:text-violet-200">
          Publish Now <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
        <form className="space-y-5">
          <div className="field">
            <label className="label">Site Name</label>
            <input className="input w-full" value="Vijay Narasingam" required />
          </div>

          <div className="field">
            <label className="label">SEO Title</label>
            <input className="input w-full" value="Vijay Narasingam — Full Stack Developer" required />
          </div>

          <div className="field">
            <label className="label">SEO Description</label>
            <input className="input w-full" value="Full stack developer building modern, scalable and interactive web experiences." required />
          </div>

          <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-violet-300/60 mb-2">
            Hero
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="field">
              <label className="label">Eyebrow</label>
              <input className="input w-full" value="Hi, I'm" />
            </div>
            <div className="field">
              <label className="label">Badge</label>
              <input className="input w-full" value="Available for new opportunities" />
            </div>
            <div className="field">
              <label className="label">Primary CTA</label>
              <input className="input w-full" value="Explore My Work" required />
            </div>
            <div className="field">
              <label className="label">Secondary CTA (Watch Intro)</label>
              <input className="input w-full" value="Watch Intro" />
            </div>
            <div className="field">
              <label className="label">Contact CTA</label>
              <input className="input w-full" value="Let's Connect" required />
            </div>
            <div className="field">
              <label className="label">Avatar Mode</label>
              <select className="input w-full">
                <option>Procedural</option>
                <option>GLB Model</option>
              </select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="field flex items-center gap-2 pt-7">
              <input type="checkbox" className="rounded border-white/[0.2] bg-[#0a0f22] text-violet-500 focus:ring-violet-500" defaultChecked />
              Show 3D
            </label>
            <label className="field flex items-center gap-2 pt-7">
              <input type="checkbox" className="rounded border-white/[0.2] bg-[#0a0f22] text-violet-500 focus:ring-violet-500" defaultChecked />
              Particles
            </label>
            <label className="field flex items-center gap-2 pt-7">
              <input type="checkbox" className="rounded border-white/[0.2] bg-[#0a0f22] text-violet-500 focus:ring-violet-500" defaultChecked />
              Floating Icons
            </label>
            <label className="field flex items-center gap-2 pt-7">
              <input type="checkbox" className="rounded border-white/[0.2] bg-[#0a0f22] text-violet-500 focus:ring-violet-500" defaultChecked />
              Auto Rotate
            </label>
            <label className="field flex items-center gap-2 pt-7">
              <input type="checkbox" className="rounded border-white/[0.2] bg-[#0a0f22] text-violet-500 focus:ring-violet-500" />
              Scroll Animation
            </label>
          </div>

          <div className="field">
            <label className="label">Avatar Media ID (for GLB mode)</label>
            <input className="input w-full" placeholder="Media UUID" />
          </div>

          <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-violet-300/60 mb-2 mt-6">
            Contact
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="field">
              <label className="label">Email</label>
              <input className="input w-full" type="email" value="vijaynarasingam12@gmail.com" required />
            </div>
            <div className="field">
              <label className="label">Phone</label>
              <input className="input w-full" value="+91 93453 28022" />
            </div>
            <div className="field">
              <label className="label">Location</label>
              <input className="input w-full" value="Krishnagiri, Tamil Nadu, India" />
            </div>
            <div className="field">
              <label className="label">Availability</label>
              <input className="input w-full" value="Open to full-time roles and considered freelance work." />
            </div>
            <div className="field">
              <label className="label">Response Time</label>
              <input className="input w-full" value="Usually within 1-2 business days." />
            </div>
            <div className="field">
              <label className="label">Success Message</label>
              <input className="input w-full" value="Thanks — your message is in my inbox. I'll get back to you soon." />
            </div>
          </div>

          <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-violet-300/60 mb-2 mt-6">
            Footer
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="field">
              <label className="label">Tagline</label>
              <input className="input w-full" value="Have a project in mind or just want to say hello?" />
            </div>
            <div className="field">
              <label className="label">Copyright</label>
              <input className="input w-full" value="© {year} Vijay Narasingam. All rights reserved." />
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
