"use client";

import { Archive, Plus, Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function AdminTableHeader({
  title,
  actions,
}: {
  title: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
      <div className="flex items-center gap-2">
        <Plus className="h-4 w-4 text-violet-300" />
        <h2 className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.16em] text-violet-300/70">
          {title}
        </h2>
      </div>
      {actions ? <div className="shrink-0">{actions}</div> : null}
    </div>
  );
}

export function AdminTable({
  columns,
  rows,
  rowActions,
  emptyMessage = "No records found.",
}: {
  columns: string[];
  rows: Array<Record<string, unknown>>;
  rowActions?: (row: Record<string, unknown>) => React.ReactNode;
  emptyMessage?: string;
}) {
  if (!rows.length) {
    return (
      <div className="glass-card rounded-2xl p-10 text-center">
        <Archive className="mx-auto h-8 w-8 text-white/10" />
        <p className="mt-4 text-sm text-white/40">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <table className="admin-table w-full text-left">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
            {rowActions ? <th className="w-20">Actions</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {columns.map((column) => (
                <td key={column}>
                  <div className="truncate max-w-[200px]">
                    {String(row[column] ?? "")}
                  </div>
                </td>
              ))}
              {rowActions ? (
                <td>{rowActions(row)}</td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdminSearch({ placeholder }: { placeholder?: string }) {
  const [query, setQuery] = useState("");
  return (
    <div className="relative max-w-md">
      <Search className="absolute left-3 top-3 h-4 w-4 text-white/25" />
      <input
        className="input pl-9 pr-3 w-full md:w-auto"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder ?? "Search…"}
      />
    </div>
  );
}

export function AdminPill({
  label,
  variant = "published",
}: {
  label: string;
  variant?: "published" | "draft" | "archived" | "new";
}) {
  const classes = cn(
    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.6rem] font-semibold",
    variant === "published"
      ? "border border-emerald-300/20 bg-emerald-400/[0.08] text-emerald-200"
      : variant === "draft"
        ? "border border-amber-300/20 bg-amber-300/[0.08] text-amber-200"
        : variant === "archived"
          ? "border border-white/[0.1] bg-white/[0.02] text-white/40"
          : "border border-sky-300/20 bg-sky-300/[0.08] text-sky-200",
  );
  return (
    <span className={classes}>
      {variant === "published" ? (
        <span className="h-1 w-1 rounded-full bg-emerald-400" />
      ) : variant === "draft" ? (
        <span className="h-1 w-1 rounded-full bg-amber-300" />
      ) : null}
      {label}
    </span>
  );
}

export function DeleteConfirmButton({
  onConfirm,
  label = "Delete",
}: {
  onConfirm: () => void;
  label?: string;
}) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="flex items-center gap-2">
      {!confirming ? (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="text-[0.65rem] font-semibold text-rose-400/70 hover:text-rose-300"
          aria-label={`Delete ${label}`}
        >
          Delete
        </button>
      ) : (
        <>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            className="text-[0.65rem] font-semibold text-white/40 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="text-[0.65rem] font-semibold text-white hover:text-rose-400"
          >
            Confirm
          </button>
        </>
      )}
    </div>
  );
}

export function AdminFormField({
  label,
  children,
  hint,
  error,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
  error?: string;
}) {
  return (
    <div className="field">
      <span className="label">{label}</span>
      {children}
      {hint ? <span className="text-[0.58rem] text-white/25">{hint}</span> : null}
      {error ? (
        <span className="mt-1 text-[0.62rem] text-rose-400/80">{error}</span>
      ) : null}
    </div>
  );
}

export function AdminButtonGroup({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-wrap gap-3">{children}</div>;
}

export function AdminButton({
  onClick,
  children,
  variant = "secondary",
  disabled,
}: {
  onClick: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
}) {
  const base = "px-3 py-2 rounded-xl text-[0.7rem] font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
  const classes =
    variant === "primary"
      ? `${base} btn-primary`
      : variant === "ghost"
        ? `${base} text-white/55 hover:text-white hover:bg-white/[0.05]`
        : `${base} btn-secondary`;
  return (
    <button type="button" onClick={onClick} className={classes} disabled={disabled}>
      {children}
    </button>
  );
}
