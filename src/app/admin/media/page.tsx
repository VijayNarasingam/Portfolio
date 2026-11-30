"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Loader2, Search, Trash2, Upload } from "lucide-react";
import { adminFetch, json } from "../api";

interface MediaAsset {
  id: string;
  filename: string;
  mimeType: string;
  size: number;
  width: number | null;
  height: number | null;
  alt: string;
  createdAt: string;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function MediaPage() {
  const [items, setItems] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    json<{ media: MediaAsset[] }>("/api/admin/media?limit=100")
      .then((data) => {
        if (!cancelled) setItems(data.media);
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

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("alt", file.name);
      const res = await adminFetch<{ media: MediaAsset }>("/api/media", {
        method: "POST",
        body: formData,
      });
      setItems((prev) => [res.media, ...prev]);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function handleDelete(item: MediaAsset) {
    if (!window.confirm(`Delete "${item.filename}"?`)) return;
    setDeletingId(item.id);
    setError("");
    try {
      await adminFetch(`/media/${item.id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((row) => row.id !== item.id));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setDeletingId(null);
    }
  }

  async function copyId(id: string) {
    await navigator.clipboard.writeText(id);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
  }

  const filtered = items.filter(
    (item) =>
      !search ||
      item.filename.toLowerCase().includes(search.toLowerCase()) ||
      item.alt.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
            Media Library
          </h1>
          <p className="text-[0.65rem] text-white/40">Upload and manage images stored in PostgreSQL</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative w-64">
            <Search className="absolute left-3 top-3 h-4 w-4 text-white/25" />
            <input
              className="input w-full pl-9 pr-3"
              placeholder="Search media…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/webp,image/png,image/jpeg,image/gif,image/avif"
            className="hidden"
            onChange={handleUpload}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="btn btn-primary btn-sm"
          >
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
            {uploading ? "Uploading…" : "Upload"}
          </button>
        </div>
      </div>

      {error ? <div className="alert alert-error">{error}</div> : null}

      <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {["Preview", "Filename", "Type", "Size", "Dimensions", "Actions"].map((head, idx) => (
                  <th
                    key={head}
                    className={`px-6 py-3 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/30 ${
                      idx === 5 ? "text-right" : ""
                    }`}
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-6 text-xs text-white/40">
                    Loading media…
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-6 text-xs text-white/40">
                    {items.length === 0 ? "No media uploaded yet." : "No matching media."}
                  </td>
                </tr>
              ) : (
                filtered.map((media) => (
                  <tr key={media.id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-6 py-4">
                      <div className="flex h-12 w-16 items-center justify-center overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.02]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`/api/media/${media.id}`}
                          alt={media.alt || media.filename}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="block text-sm font-medium text-white">{media.filename}</span>
                      <span className="font-mono text-[0.6rem] text-white/40">{media.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-[0.62rem] text-white/45">{media.mimeType}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-white/55">{formatBytes(media.size)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-[0.62rem] text-white/50">
                        {media.width && media.height ? `${media.width}×${media.height}` : "—"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => void copyId(media.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-white/50 hover:border-violet-400/40 hover:text-violet-300"
                          aria-label={`Copy ID for ${media.filename}`}
                        >
                          {copiedId === media.id ? (
                            <Check className="h-3.5 w-3.5 text-emerald-300" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(media)}
                          disabled={deletingId === media.id}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-white/50 hover:border-rose-400/40 hover:text-rose-400 disabled:opacity-50"
                          aria-label={`Delete ${media.filename}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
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
