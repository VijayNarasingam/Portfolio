"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, Play, Sparkles, X } from "lucide-react";
import type { HeroSettings, ProfileContent } from "@/lib/content/types";

const script = [
  { type: "input", text: "whoami" },
  { type: "output", text: "Vijay Narasingam" },
  { type: "muted", text: "Full Stack Developer · Krishnagiri, Tamil Nadu, India" },
  { type: "input", text: "cat focus.txt" },
  {
    type: "output",
    text: "Building responsive, scalable products with React, Next.js, Node.js and PostgreSQL.",
  },
  { type: "input", text: "ls projects/" },
  {
    type: "output",
    text: "ayngaran-futura/   brainwaystech/   surkhaab/   nexora-checksheet/",
  },
  { type: "input", text: "cat availability.txt" },
  {
    type: "output",
    text: "Open to full-time roles and considered freelance work.",
  },
  { type: "input", text: "echo \"let's build something.\"" },
  { type: "success", text: "let's build something." },
] as const;

const totalChars = script.reduce((sum, line) => sum + line.text.length, 0);

export function HeroActions({
  hero,
  profile,
}: {
  hero: Pick<HeroSettings, "primaryCta" | "secondaryCta" | "contactCta" | "badge">;
  profile: Pick<ProfileContent, "initials" | "name" | "title" | "profileInfo">;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/projects" className="btn btn-primary">
          {hero.primaryCta}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn btn-secondary"
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-white/10">
            <Play className="h-2.5 w-2.5 fill-current" />
          </span>
          {hero.secondaryCta}
        </button>
        <Link
          href="/contact"
          className="link-arrow ml-1 hidden sm:inline-flex"
        >
          {hero.contactCta}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <IntroModal
        open={open}
        onClose={() => setOpen(false)}
        profile={profile}
        hero={hero}
      />
    </>
  );
}

function IntroModal({
  open,
  onClose,
  profile,
  hero,
}: {
  open: boolean;
  onClose: () => void;
  profile: Pick<ProfileContent, "initials" | "name" | "title" | "profileInfo">;
  hero: Pick<HeroSettings, "primaryCta" | "secondaryCta" | "contactCta" | "badge">;
}) {
  const reduced = useReducedMotion();
  const [cursor, setCursor] = useState(0);
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      setCursor(0);
      setSkipped(false);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open || skipped || reduced) {
      if (open && reduced) {
        const timer = window.setTimeout(() => setCursor(totalChars), 0);
        return () => window.clearTimeout(timer);
      }
      return;
    }
    if (cursor >= totalChars) return;

    const timer = window.setInterval(() => {
      setCursor((value) => {
        if (value >= totalChars) {
          window.clearInterval(timer);
          return value;
        }
        return value + 2;
      });
    }, 16);

    return () => window.clearInterval(timer);
  }, [open, skipped, reduced, cursor]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const visibleLines = useMemo(() => {
    let consumed = 0;
    const result: Array<{ type: string; text: string; partial: boolean }> = [];

    for (const line of script) {
      if (consumed >= cursor) break;
      const remaining = cursor - consumed;
      if (remaining >= line.text.length) {
        result.push({ type: line.type, text: line.text, partial: false });
        consumed += line.text.length;
      } else {
        result.push({
          type: line.type,
          text: line.text.slice(0, remaining),
          partial: true,
        });
        break;
      }
    }

    return result;
  }, [cursor]);

  const complete = cursor >= totalChars;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="intro-title"
        >
          <div
            className="absolute inset-0 bg-[#02030a]/85 backdrop-blur-xl"
            onClick={onClose}
          />
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl overflow-hidden rounded-[1.75rem] border border-white/[0.12] bg-[#070b1a] shadow-[0_40px_140px_rgba(2,6,23,0.8)]"
          >
            <div className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 rounded-full bg-violet-600/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />

            <div className="relative flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[0.65rem] tracking-[0.08em] text-white/35">
                  vijay@portfolio — intro
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.1] text-white/60 transition-colors hover:border-white/20 hover:text-white"
                aria-label="Close intro"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative grid gap-6 p-5 sm:grid-cols-[1fr_0.62fr] sm:p-7">
              <div>
                <div className="mb-4 flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-violet-500/15 text-violet-300">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  <h2
                    id="intro-title"
                    className="font-display text-lg font-bold tracking-[-0.03em] text-white"
                  >
                    A quick introduction
                  </h2>
                </div>

                <div className="min-h-[298px] rounded-xl border border-white/[0.07] bg-[#040711]/90 p-4 font-mono text-[0.7rem] leading-6 sm:text-[0.76rem]">
                  {visibleLines.map((line, index) => {
                    if (line.type === "input") {
                      return (
                        <p key={index} className="text-white/80">
                          <span className="mr-2 text-emerald-400">➜</span>
                          <span className="mr-2 text-sky-400">~</span>
                          {line.text}
                          {line.partial ? (
                            <span className="cursor-blink ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-violet-300" />
                          ) : null}
                        </p>
                      );
                    }
                    return (
                      <p
                        key={index}
                        className={
                          line.type === "muted"
                            ? "pl-6 text-white/35"
                            : line.type === "success"
                              ? "pl-6 text-emerald-300"
                              : "pl-6 text-violet-200/85"
                        }
                      >
                        {line.text}
                        {line.partial ? (
                          <span className="cursor-blink ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-violet-300" />
                        ) : null}
                      </p>
                    );
                  })}
                  {complete ? (
                    <p className="mt-2 text-white/80">
                      <span className="mr-2 text-emerald-400">➜</span>
                      <span className="mr-2 text-sky-400">~</span>
                      <span className="cursor-blink inline-block h-3.5 w-1.5 translate-y-0.5 bg-violet-300" />
                    </p>
                  ) : null}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Link href="/projects" onClick={onClose} className="btn btn-primary btn-sm">
                    Explore my work
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link href="/contact" onClick={onClose} className="btn btn-secondary btn-sm">
                    <Mail className="h-3.5 w-3.5" />
                    Get in touch
                  </Link>
                  {!complete ? (
                    <button
                      type="button"
                      onClick={() => setSkipped(true)}
                      className="ml-auto text-[0.7rem] font-semibold text-white/35 transition-colors hover:text-white/70"
                    >
                      Skip intro
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="relative hidden flex-col justify-between rounded-xl border border-white/[0.07] bg-gradient-to-b from-violet-500/[0.09] to-transparent p-5 sm:flex">
                <div className="relative mx-auto mt-2 grid h-32 w-32 place-items-center">
                  <span className="absolute inset-0 rounded-full border border-violet-400/20" />
                  <span className="absolute inset-4 rounded-full border border-sky-400/20" />
                  <span className="absolute inset-0 animate-pulse-ring rounded-full border border-violet-400/20" />
                  <span className="grid h-20 w-20 place-items-center rounded-2xl border border-white/15 bg-gradient-to-br from-violet-500 via-indigo-500 to-sky-500 font-display text-2xl font-extrabold tracking-[-0.08em] text-white shadow-[0_18px_50px_rgba(99,102,241,0.4)]">
                    {profile.initials}
                  </span>
                </div>
                <div className="text-center">
                  <p className="font-display text-xl font-bold tracking-[-0.04em] text-white">
                    {profile.name}
                  </p>
                  <p className="mt-1 text-[0.72rem] text-violet-200/60">{profile.title}</p>
                </div>
                <div className="mt-5 grid gap-2 text-[0.66rem]">
                  <span className="flex items-center gap-2 text-white/45">
                    <span className="h-1 w-1 rounded-full bg-emerald-400" />
                    {hero.badge}
                  </span>
                  <span className="flex items-center gap-2 text-white/45">
                    <span className="h-1 w-1 rounded-full bg-violet-400" />
                    {profile.profileInfo[0]?.value ?? "Full stack product engineering"}
                  </span>
                  <span className="flex items-center gap-2 text-white/45">
                    <span className="h-1 w-1 rounded-full bg-sky-400" />
                    {profile.profileInfo[1]?.value ?? "Tamil Nadu, India"}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
