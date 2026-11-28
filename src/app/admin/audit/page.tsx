"use client";

import { ShieldAlert } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function AuditPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
            Audit Log
          </h1>
          <p className="text-[0.6rem] text-white/40">Admin activity trail</p>
        </div>
        <ButtonLink href="#" variant="secondary">
          <ShieldAlert className="h-3.5 w-3.5" /> Export Logs
        </ButtonLink>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="px-6 py-3 text-[0.58rem] font-mono uppercase tracking-[0.14em] text-white/30">
                  Time
                </th>
                <th className="px-6 py-3 text-[0.58rem] font-mono uppercase tracking-[0.14em] text-white/30">
                  Action
                </th>
                <th className="px-6 py-3 text-[0.58rem] font-mono uppercase tracking-[0.14em] text-white/30">
                  Entity
                </th>
                <th className="px-6 py-3 text-[0.58rem] font-mono uppercase tracking-[0.14em] text-white/30">
                  Entity ID
                </th>
                <th className="px-6 py-3 text-[0.58rem] font-mono uppercase tracking-[0.14em] text-white/30">
                  Details
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {[
                { time: "2:15 PM", action: "Login", entity: "Auth", entityId: "vijay", details: "Successful sign-in" },
                { time: "2:10 PM", action: "Update", entity: "Profile", entityId: "1", details: "Updated intro text" },
                { time: "1:45 PM", action: "Create", entity: "Project", entityId: "proj-04", details: "Added Analytics Dashboard" },
                { time: "1:30 PM", action: "Publish", entity: "Site", entityId: "all", details: "Published draft changes" },
                { time: "1:15 PM", action: "Delete", entity: "Skill", entityId: "skill-02", details: "Removed old skill entry" },
              ].map((log, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-[0.6rem] text-white/40 font-mono">{log.time}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[0.6rem] text-white/50">{log.action}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[0.6rem] text-white/50">{log.entity}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[0.6rem] text-white/40 font-mono">{log.entityId}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[0.6rem] text-white/40">{log.details}</span>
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
