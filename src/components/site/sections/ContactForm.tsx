"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

const initial = { name: "", email: "", subject: "", message: "", website: "" };

export function ContactForm({ successMessage }: { successMessage: string }) {
  const [values, setValues] = useState(initial);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const update = (key: keyof typeof initial) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setError(payload.error || "Your message could not be sent. Please try again.");
        setStatus("error");
        return;
      }

      setValues(initial);
      setStatus("success");
    } catch {
      setError("Network error. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="glass-card rounded-2xl p-8 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-emerald-300/20 bg-emerald-400/10">
          <CheckCircle2 className="h-6 w-6 text-emerald-300" />
        </span>
        <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.03em] text-white">
          Message sent
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-[0.82rem] leading-6 text-white/50">
          {successMessage}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn btn-secondary btn-sm mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="glass-card rounded-2xl p-5 sm:p-6" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="field">
          <span className="label">Your name</span>
          <input
            className="input"
            name="name"
            value={values.name}
            onChange={update("name")}
            placeholder="Your name"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
          />
        </label>
        <label className="field">
          <span className="label">Email address</span>
          <input
            className="input"
            name="email"
            type="email"
            value={values.email}
            onChange={update("email")}
            placeholder="you@example.com"
            required
            maxLength={254}
            autoComplete="email"
          />
        </label>
      </div>

      <label className="field mt-4">
        <span className="label">Subject <span className="font-normal text-white/25">(optional)</span></span>
        <input
          className="input"
          name="subject"
          value={values.subject}
          onChange={update("subject")}
          placeholder="A role, a project, or a hello"
          maxLength={200}
        />
      </label>

      <label className="field mt-4">
        <span className="label">Message</span>
        <textarea
          className="textarea"
          name="message"
          value={values.message}
          onChange={update("message")}
          placeholder="Tell me a little about what you have in mind…"
          required
          minLength={10}
          maxLength={5000}
          rows={6}
        />
        <span className="mt-1 flex items-center justify-between font-mono text-[0.55rem] text-white/25">
          <span>At least 10 characters</span>
          <span>{values.message.length} / 5000</span>
        </span>
      </label>

      <label className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <span>Website</span>
        <input
          name="website"
          value={values.website}
          onChange={update("website")}
          tabIndex={-1}
          autoComplete="off"
        />
      </label>

      {status === "error" && error ? (
        <div className="alert alert-error mt-4" role="alert">
          {error}
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[16rem] text-[0.62rem] leading-5 text-white/25">
          Your details are only used to reply to this message.
        </p>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
