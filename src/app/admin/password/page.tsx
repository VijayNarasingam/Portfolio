"use client";

import { Lock } from "lucide-react";

export default function PasswordPage() {
  return (
    <div className="max-w-md mx-auto space-y-6 py-8">
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Lock className="h-5 w-5 text-violet-300" />
          <h2 className="font-display text-xl font-bold tracking-[-0.03em] text-white">
            Change Password
          </h2>
        </div>
        <p className="text-sm text-white/40 mb-6">
          Choose a strong password (at least 12 characters with a letter and a number).
        </p>

        <form className="space-y-4">
          <div className="field">
            <span className="label">Current Password</span>
            <input className="input w-full" type="password" required />
          </div>

          <div className="field">
            <span className="label">New Password</span>
            <input className="input w-full" type="password" required minLength={12} />
            <p className="text-[0.58rem] text-white/25">
              At least 12 characters, one letter and one number.
            </p>
          </div>

          <div className="field">
            <span className="label">Confirm New Password</span>
            <input className="input w-full" type="password" required />
          </div>

          <button
            className="w-full h-11 rounded-xl border border-violet-500/30 bg-gradient-to-r from-violet-500 to-indigo-500 text-sm font-medium text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
          >
            Change Password
          </button>
        </form>
      </div>
    </div>
  );
}
