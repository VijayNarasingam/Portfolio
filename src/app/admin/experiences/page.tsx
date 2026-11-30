"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { adminFetch, json } from "../api";

interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  status: "draft" | "published";
  sortOrder: number;
}

export default function ExperiencesPage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let cancelled = false;
    json<{ experiences: Experience[] }>("/api/admin/experiences")
      .then((data) => {
        if (!cancelled) setExperiences(data.experiences);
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

  async function handleDelete(experience: Experience) {
    if (!window.confirm(`Delete "${experience.company}"? This cannot be undone.`)) return;
    setDeletingId(experience.id);
    setError("");
    try {
      await adminFetch(`/experiences/${experience.id}`, { method: "DELETE" });
      setExperiences((prev) => prev.filter((item) => item.id !== experience.id));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setDeletingId(null);
    }
  }

  const filtered = experiences.filter(
    (experience) =>
      !search ||
      experience.company.toLowerCase().includes(search.toLowerCase()) ||
      experience.role.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
            Experience
          </h1>
          <p className="text-[0.6rem] text-white/40">Manage your work history</p>
        </div>
        <ButtonLink href="/admin/experiences/new" variant="primary">
          <Plus className="h-4 w-4" /> Add Entry
        </ButtonLink>
      </div>

      {error ? (
        <div className="alert alert-error flex items-center gap-2">{error}</div>
      ) : null}

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.06]">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-white/25" />
            <input
              className="input pl-9 pr-3 w-full"
              placeholder="Search company or role…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {["Company", "Role", "Period", "Status", "Actions"].map((heading) => (
                  <th
                    key={heading}
                    className={`px-6 py-3 text-[0.58rem] font-mono uppercase tracking-[0.14em] text-white/30 ${
                      heading === "Actions" ? "text-right" : ""
                    }`}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {loading ? (
                <tr>
                  <td className="px-6 py-6 text-[0.65rem] text-white/40" colSpan={5}>
                    Loading experience…
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td className="px-6 py-6 text-[0.65rem] text-white/40" colSpan={5}>
                    {experiences.length === 0 ? "No experience entries yet." : "No entries match your search."}
                  </td>
                </tr>
              ) : (
                filtered.map((experience) => {
                  const period = `${experience.startDate} — ${
                    experience.isCurrent ? "Present" : experience.endDate || "Present"
                  }`;
                  return (
                    <tr key={experience.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center">
                            <span className="text-[0.55rem] font-mono text-white/40">
                              {experience.company.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <span className="text-sm font-medium text-white">{experience.company}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[0.6rem] text-white/50">{experience.role}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[0.6rem] text-white/50">{period}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-[0.58rem] font-medium ${
                            experience.status === "published"
                              ? "text-emerald-300 border border-emerald-300/20 bg-emerald-400/[0.08]"
                              : "text-amber-300 border border-amber-300/20 bg-amber-300/[0.08]"
                          }`}
                        >
                          {experience.status === "published" ? "Published" : "Draft"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center gap-2 justify-end">
                          <Link
                            href={`/admin/experiences/${experience.id}`}
                            className="h-8 w-8 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/50 hover:text-violet-300 hover:border-violet-400/40"
                            aria-label={`Edit ${experience.company}`}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            className="h-8 w-8 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/50 hover:text-rose-400 hover:border-rose-400/40 disabled:opacity-50"
                            onClick={() => handleDelete(experience)}
                            disabled={deletingId === experience.id}
                            aria-label={`Delete ${experience.company}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
