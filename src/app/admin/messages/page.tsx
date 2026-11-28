"use client";

import { useCallback, useEffect, useState } from "react";
import { Mail, Search, Trash2, Loader2 } from "lucide-react";
import { adminFetch, json } from "../api";

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  createdAt: string;
}

const statusStyles: Record<string, string> = {
  new: "text-orange-300 border-orange-300/20 bg-orange-400/[0.08]",
  read: "text-sky-300 border-sky-300/20 bg-sky-400/[0.08]",
  replied: "text-violet-300 border-violet-300/20 bg-violet-400/[0.08]",
  archived: "text-white/40 border-white/[0.1] bg-white/[0.02]",
};

const STATUSES = ["new", "read", "replied", "archived"] as const;

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ limit: "100" });
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (search.trim()) params.set("search", search.trim());
      const data = await json<{ messages: Message[] }>(
        `/api/admin/messages?${params.toString()}`,
      );
      setMessages(data.messages);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => void load(), 300);
    return () => clearTimeout(timer);
  }, [load]);

  async function handleStatus(message: Message, status: Message["status"]) {
    setBusyId(message.id);
    setError("");
    try {
      await adminFetch(`/messages/${message.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setMessages((prev) =>
        prev.map((item) => (item.id === message.id ? { ...item, status } : item)),
      );
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(message: Message) {
    if (!window.confirm(`Delete the message from "${message.name}"?`)) return;
    setBusyId(message.id);
    setError("");
    try {
      await adminFetch(`/messages/${message.id}`, { method: "DELETE" });
      setMessages((prev) => prev.filter((item) => item.id !== message.id));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
            Contact Messages
          </h1>
          <p className="text-[0.6rem] text-white/40">Manage contact form submissions</p>
        </div>
        <div className="flex gap-2">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-white/25" />
            <input
              className="input pl-9 pr-3 w-full"
              placeholder="Search name or email…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <select
            className="input-sm bg-transparent text-white/70 border-none focus:ring-0"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">All status</option>
            <option value="new">New</option>
            <option value="read">Read</option>
            <option value="replied">Replied</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {error ? (
        <div className="alert alert-error flex items-center gap-2">{error}</div>
      ) : null}

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {["Name", "Email", "Subject", "Status", "Received", "Actions"].map((heading) => (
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
                  <td className="px-6 py-6 text-[0.65rem] text-white/40" colSpan={6}>
                    Loading messages…
                  </td>
                </tr>
              ) : messages.length === 0 ? (
                <tr>
                  <td className="px-6 py-6 text-[0.65rem] text-white/40" colSpan={6}>
                    No messages found.
                  </td>
                </tr>
              ) : (
                messages.map((message) => (
                  <tr key={message.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-[0.55rem] font-mono text-white/40">
                          {message.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm font-medium text-white">{message.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <a
                        href={`mailto:${message.email}`}
                        className="text-[0.6rem] text-white/50 font-mono truncate max-w-[200px] inline-block hover:text-violet-300"
                      >
                        {message.email}
                      </a>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[0.6rem] text-white/50">{message.subject || "—"}</span>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        className={`px-2.5 py-1 rounded-lg text-[0.58rem] font-medium bg-transparent ${statusStyles[message.status]}`}
                        value={message.status}
                        onChange={(event) =>
                          handleStatus(message, event.target.value as Message["status"])
                        }
                        disabled={busyId === message.id}
                      >
                        {STATUSES.map((status) => (
                          <option key={status} value={status} className="bg-[#0a0f22] text-white">
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[0.6rem] text-white/40 font-mono">
                        {new Date(message.createdAt).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <a
                          href={`mailto:${message.email}`}
                          className="h-8 w-8 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/50 hover:text-violet-300 hover:border-violet-400/40"
                          aria-label={`Email ${message.name}`}
                        >
                          <Mail className="h-3.5 w-3.5" />
                        </a>
                        <button
                          className="h-8 w-8 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/50 hover:text-rose-400 hover:border-rose-400/40 disabled:opacity-50"
                          onClick={() => handleDelete(message)}
                          disabled={busyId === message.id}
                          aria-label={`Delete message from ${message.name}`}
                        >
                          {busyId === message.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
