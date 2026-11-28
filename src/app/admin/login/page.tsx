"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, AlertTriangle } from "lucide-react";
import { LogoMark } from "@/components/ui/LogoMark";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload.error || "Invalid username or password.");
        setSubmitting(false);
        return;
      }

      router.push("/admin");
    } catch {
      setError("Network error. Check your connection and try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#05060f]">
      <div className="w-full max-w-md p-6">
        <div className="flex flex-col items-center gap-3 mb-8">
          <div className="relative flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-violet-500 via-indigo-500 to-sky-500 shadow-[0_10px_30px_rgba(99,102,241,0.4)]">
            <LogoMark initials="VN" />
          </div>
          <div className="text-center">
            <h1 className="font-display text-xl font-bold tracking-[-0.03em] text-white">
              Admin Console
            </h1>
            <p className="mt-1 text-sm text-white/40">
              Vijay Narasingam — Portfolio CMS
            </p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="glass-card rounded-2xl p-6"
          noValidate
        >
          <div className="grid gap-4">
            <label className="field">
              <span className="label">Username</span>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-white/25" />
                <input
                  className="input pl-9"
                  name="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  required
                  maxLength={64}
                  autoComplete="username"
                  disabled={submitting}
                />
              </div>
            </label>
            <label className="field">
              <span className="label">Password</span>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-white/25" />
                <input
                  className="input pl-9"
                  type="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                  maxLength={128}
                  autoComplete="current-password"
                  disabled={submitting}
                />
              </div>
            </label>
            {error ? (
              <div className="alert alert-error flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                {error}
              </div>
            ) : null}
          </div>

          <div className="mt-6">
            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="relative inline-block h-3 w-3 overflow-hidden">
                    <span className="animate-spin absolute h-full w-full rounded-full border-2 border-current border-t-transparent" />
                  </span>
                  Signing in…
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </div>

          <p className="mt-4 text-[0.68rem] text-center text-white/30">
            Secure administrator area. Sessions expire after 7 days.
          </p>
        </form>
      </div>
    </div>
  );
}
