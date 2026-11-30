"use client";

import { useState } from "react";
import { Loader2, Lock } from "lucide-react";
import { adminFetch } from "../api";

export default function PasswordPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess(false);
    try {
      await adminFetch("/password", {
        method: "POST",
        body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setSuccess(true);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md space-y-6 py-8">
      <div className="glass-card rounded-2xl p-6">
        <div className="mb-4 flex items-center gap-3">
          <Lock className="h-5 w-5 text-violet-300" />
          <h2 className="font-display text-xl font-bold tracking-[-0.03em] text-white">
            Change Password
          </h2>
        </div>
        <p className="mb-6 text-sm text-white/45">
          Choose a strong password (at least 12 characters with a letter and a number).
        </p>

        {error ? <div className="alert alert-error mb-4">{error}</div> : null}
        {success ? (
          <div className="alert alert-success mb-4">
            Password updated. Other active sessions have been signed out.
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="field">
            <label className="label">Current Password</label>
            <input
              className="input w-full"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          <div className="field">
            <label className="label">New Password</label>
            <input
              className="input w-full"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={12}
              autoComplete="new-password"
            />
            <p className="text-[0.6rem] text-white/30">
              At least 12 characters, one letter and one number.
            </p>
          </div>

          <div className="field">
            <label className="label">Confirm New Password</label>
            <input
              className="input w-full"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              autoComplete="new-password"
            />
          </div>

          <button type="submit" disabled={submitting} className="btn btn-primary w-full">
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {submitting ? "Updating…" : "Change Password"}
          </button>
        </form>
      </div>
    </div>
  );
}
