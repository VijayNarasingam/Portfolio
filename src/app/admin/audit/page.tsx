"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { json } from "../api";

interface AuditEntry {
  id: string;
  action: string;
  entity: string;
  entityId: string;
  metadata: Record<string, unknown>;
  createdAt: string;
}

export default function AuditPage() {
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    json<{ logs: AuditEntry[] }>("/api/admin/audit?limit=100")
      .then((data) => {
        if (!cancelled) setLogs(data.logs);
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

  function exportJson() {
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `audit-logs-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
            Audit Log
          </h1>
          <p className="text-[0.65rem] text-white/40">Admin activity trail</p>
        </div>
        <button
          type="button"
          onClick={exportJson}
          disabled={!logs.length}
          className="btn btn-secondary btn-sm"
        >
          <Download className="h-3.5 w-3.5" /> Export Logs
        </button>
      </div>

      {error ? <div className="alert alert-error">{error}</div> : null}

      <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {["Time", "Action", "Entity", "Entity ID", "Details"].map((heading) => (
                  <th
                    key={heading}
                    className="px-6 py-3 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/30"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-6 text-xs text-white/40">
                    Loading audit logs…
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-6 text-xs text-white/40">
                    No audit activity recorded yet.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-6 py-4">
                      <span className="font-mono text-[0.62rem] text-white/45">
                        {new Date(log.createdAt).toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium text-white/75">{log.action}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-white/55">{log.entity || "—"}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-[0.62rem] text-white/40">
                        {log.entityId || "—"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-[0.62rem] text-white/40">
                        {Object.keys(log.metadata ?? {}).length
                          ? JSON.stringify(log.metadata)
                          : "—"}
                      </span>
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
