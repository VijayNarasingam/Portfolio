"use client";

import { Plus, Trash2, Search } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function MediaPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
            Media Library
          </h1>
          <p className="text-[0.6rem] text-white/40">Manage your media assets</p>
        </div>
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-white/25" />
          <input className="input pl-9 pr-3 w-full" placeholder="Search media…" />
        </div>
        <div className="flex gap-2">
          <ButtonLink href="#" variant="primary">
            <Plus className="h-4 w-4" /> Upload
          </ButtonLink>
        </div>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="px-6 py-3 text-[0.58rem] font-mono uppercase tracking-[0.14em] text-white/30">
                  Preview
                </th>
                <th className="px-6 py-3 text-[0.58rem] font-mono uppercase tracking-[0.14em] text-white/30">
                  Filename
                </th>
                <th className="px-6 py-3 text-[0.58rem] font-mono uppercase tracking-[0.14em] text-white/30">
                  Type
                </th>
                <th className="px-6 py-3 text-[0.58rem] font-mono uppercase tracking-[0.14em] text-white/30">
                  Size
                </th>
                <th className="px-6 py-3 text-[0.58rem] font-mono uppercase tracking-[0.14em] text-white/30">
                  Dimensions
                </th>
                <th className="px-6 py-3 text-[0.58rem] font-mono uppercase tracking-[0.14em] text-white/30 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {[
                { name: "ayngaran.webp", type: "image/webp", size: "52 KB", dims: "1200×630", alt: "Ayngaran Futura preview" },
                { name: "brainways.webp", type: "image/webp", size: "41 KB", dims: "800×400", alt: "BrainwaysTech preview" },
                { name: "surkhaab.webp", type: "image/webp", size: "83 KB", dims: "1024×512", alt: "Surkhaab preview" },
                { name: "nexora.webp", type: "image/webp", size: "43 KB", dims: "900×450", alt: "Nexora preview" },
              ].map((media, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <div className="h-12 w-16 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center overflow-hidden">
                      <span className="text-[0.5rem] text-white/40 font-mono">{media.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-white block">{media.name}</span>
                    <span className="text-[0.58rem] text-white/40 font-mono">{media.alt}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[0.6rem] text-white/40 font-mono">{media.type}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[0.6rem] text-white/50">{media.size}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[0.6rem] text-white/50 font-mono">{media.dims}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center gap-2 justify-end">
                      <button className="h-8 w-8 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/50 hover:text-rose-400 hover:border-rose-400/40" onClick={() => {}}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
