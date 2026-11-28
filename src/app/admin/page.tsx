"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Folder,
  Mail,
  Sparkles,
  Star,
  User,
  Users,
} from "lucide-react";
import { json } from "./api";

type StatRow = { total?: number; published?: number; draft?: number };

interface StatsResponse {
  projectStats: StatRow[];
  skillStats: StatRow[];
  experienceStats: StatRow[];
  messageStats: StatRow[];
  mediaStats: StatRow[];
  recentMessages: Array<{
    id: string;
    name: string;
    email: string;
    subject: string;
    status: string;
    createdAt: string;
  }>;
  generatedAt: string;
}

function buildCards(stats: StatsResponse | null) {
  const projects = stats?.projectStats?.[0];
  const skills = stats?.skillStats?.[0];
  const experience = stats?.experienceStats?.[0];
  const messages = stats?.messageStats?.[0];

  return [
    {
      icon: <Folder className="h-5 w-5" />,
      iconBg: "bg-violet-500/20",
      iconColor: "text-violet-300",
      title: "Total Projects",
      value: stats ? String(projects?.total ?? 0) : "—",
      description: "All project entries",
    },
    {
      icon: <CheckCircle2 className="h-5 w-5" />,
      iconBg: "bg-sky-500/20",
      iconColor: "text-sky-300",
      title: "Published",
      value: stats ? String(projects?.published ?? 0) : "—",
      description: "Live on the website",
    },
    {
      icon: <FileText className="h-5 w-5" />,
      iconBg: "bg-orange-500/20",
      iconColor: "text-orange-300",
      title: "Draft",
      value: stats ? String(projects?.draft ?? 0) : "—",
      description: "Unpublished content",
    },
    {
      icon: <Star className="h-5 w-5" />,
      iconBg: "bg-emerald-500/20",
      iconColor: "text-emerald-300",
      title: "Total Skills",
      value: stats ? String(skills?.total ?? 0) : "—",
      description: "Skills in toolkit",
    },
    {
      icon: <Users className="h-5 w-5" />,
      iconBg: "bg-fuchsia-500/20",
      iconColor: "text-fuchsia-300",
      title: "Experience",
      value: stats ? String(experience?.total ?? 0) : "—",
      description: "Work history entries",
    },
    {
      icon: <Mail className="h-5 w-5" />,
      iconBg: "bg-emerald-500/20",
      iconColor: "text-emerald-300",
      title: "Contacts",
      value: stats ? String(messages?.total ?? 0) : "—",
      description: "Contact messages",
    },
  ];
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    json<StatsResponse>("/api/admin/stats")
      .then((data) => {
        if (!cancelled) setStats(data);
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

  const statCards = buildCards(stats);
  const recentMessages = stats?.recentMessages ?? [];

  return (
    <div className="space-y-8">
      {error ? (
        <div className="alert alert-error flex items-center gap-2">{error}</div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-6">
        {statCards.map((card) => (
          <div
            key={card.title}
            className="rounded-2xl p-5 border border-white/[0.06] bg-gradient-to-br from-white/[0.02] to-transparent relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 h-8 w-8 bg-white/[0.03] rounded-bl-2xl" />
            <div className="flex items-center gap-3 mb-4">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${card.iconBg}`}>
                {card.icon}
              </div>
            </div>
            <div className="flex items-baseline gap-1 mb-1">
              <span className="font-display text-2xl font-bold text-white">
                {loading ? <span className="inline-block h-6 w-8 animate-pulse rounded bg-white/10" /> : card.value}
              </span>
              <span className="text-[0.6rem] text-white/30">{card.description}</span>
            </div>
            <p className="text-[0.58rem] text-white/40">{card.title}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Website Overview Chart */}
        <div className="lg:col-span-7 rounded-2xl p-5 border border-white/[0.06] bg-white/[0.02] flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-sm font-bold tracking-[-0.02em] text-white">
              Website Overview
            </h2>
            <div className="h-8 w-24 rounded-xl border border-white/[0.08] bg-white/[0.02] flex items-center justify-between px-2 text-[0.58rem] text-white/60">
              <span>Last 30 Days</span>
              <svg className="h-3 w-3 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          <div className="flex-1 relative h-48 w-full">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 400" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#05060f" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M50 300 Q 120 260 200 280 T 350 220 T 500 240 T 650 180 T 780 200 T 900 160 T 950 280"
                fill="url(#chartGrad)"
                stroke="#8b5cf6"
                strokeWidth="2"
                fillOpacity="0.35"
              />
              <circle cx="780" cy="200" r="5" fill="#a78bfa" />
              <circle cx="950" cy="280" r="5" fill="#a78bfa" />
            </svg>
            <div className="absolute bottom-0 left-0 w-full h-8 flex justify-between text-[0.55rem] text-white/30 font-mono">
              <span>Jul 01</span>
              <span>Jul 08</span>
              <span>Jul 15</span>
              <span>Jul 22</span>
              <span>Jul 30</span>
            </div>
            <div className="absolute top-4 right-4 rounded-lg border border-white/[0.1] bg-white/[0.05] px-2.5 py-1">
              <span className="text-[0.58rem] font-bold text-white">Visitors</span>
              <span className="text-[0.65rem] text-violet-300">89</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-3 rounded-2xl p-5 border border-white/[0.06] bg-white/[0.02]">
          <h2 className="font-display text-sm font-bold tracking-[-0.02em] text-white mb-4">
            Quick Actions
            <div className="inline-block h-3 w-3 rounded-full bg-sky-400/40 border border-white/10" />
          </h2>
          <div className="grid gap-3">
            {[
              { icon: <User className="h-4 w-4" />, label: "Edit Profile", href: "/admin/settings", color: "bg-violet-500/20 text-violet-300" },
              { icon: <ArrowRight className="h-4 w-4" />, label: "Add Project", href: "/admin/projects/new", color: "bg-sky-500/20 text-sky-300" },
              { icon: <Sparkles className="h-4 w-4" />, label: "Manage Skills", href: "/admin/skills", color: "bg-emerald-500/20 text-emerald-300" },
              { icon: <Folder className="h-4 w-4" />, label: "Add Experience", href: "/admin/experiences/new", color: "bg-orange-500/20 text-orange-300" },
              { icon: <Mail className="h-4 w-4" />, label: "View Contacts", href: "/admin/messages", color: "bg-sky-500/20 text-sky-300" },
              { icon: <Star className="h-4 w-4" />, label: "Website Settings", href: "/admin/settings", color: "bg-cyan-500/20 text-cyan-300" },
            ].map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-all hover:-translate-y-1 hover:border-white/20"
              >
                <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${action.color}`}>
                  {action.icon}
                </div>
                <span className="text-[0.65rem] font-medium text-white/80">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 rounded-2xl p-5 border border-white/[0.06] bg-white/[0.02]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-sm font-bold tracking-[-0.02em] text-white">
              Recent Messages
            </h2>
            <Link href="/admin/messages" className="text-[0.58rem] text-violet-300 flex items-center gap-1 hover:text-violet-200">
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-4">
            {loading ? (
              <p className="text-[0.6rem] text-white/30">Loading…</p>
            ) : recentMessages.length === 0 ? (
              <p className="text-[0.6rem] text-white/30">No messages yet.</p>
            ) : (
              recentMessages.map((message) => (
                <div key={message.id} className="flex gap-3">
                  <div className="relative h-8 w-8 flex items-center justify-center text-emerald-400">
                    <Mail className="h-3 w-3" />
                    <span className="absolute -inset-0.5 rounded-full border border-white/10" />
                  </div>
                  <div className="flex-1">
                    <div className="text-white/70">{message.subject || message.name}</div>
                    <span className="text-[0.55rem] text-white/30 font-mono">{timeAgo(message.createdAt)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Project Management */}
        <div className="lg:col-span-6 rounded-2xl p-5 border border-white/[0.06] bg-white/[0.02]">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${statCards[0].iconBg}`}>
                {statCards[0].icon}
              </div>
              <h2 className="font-display text-sm font-bold tracking-[-0.02em] text-white">
                Project Management
              </h2>
            </div>
            <Link href="/admin/projects" className="text-[0.58rem] text-violet-300 flex items-center gap-1 hover:text-violet-200">
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid gap-4">
            <Link
              href="/admin/projects"
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 flex items-center justify-between transition-all hover:bg-white/[0.04]"
            >
              <div>
                <h3 className="text-sm font-medium text-white">Manage projects</h3>
                <p className="text-[0.58rem] text-white/40 font-mono">
                  {stats ? `${projectsSummary(statCards)}` : "Loading…"}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-white/40" />
            </Link>
          </div>
        </div>

        {/* Skills Overview */}
        <div className="lg:col-span-3 rounded-2xl p-5 border border-white/[0.06] bg-white/[0.02]">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-emerald-300" />
              </div>
              <h2 className="font-display text-sm font-bold tracking-[-0.02em] text-white">
                Skills Overview
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-3 mb-5">
            <div className="relative h-24 w-24">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="50%" cy="50%" r="42%" stroke="#0a0e22" strokeWidth="10" fill="none" />
                <circle
                  cx="50%"
                  cy="50%"
                  r="42%"
                  stroke="url(#skillsGrad)"
                  strokeWidth="10"
                  fill="none"
                  strokeDasharray="264"
                  strokeDashoffset="26"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="skillsGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="50%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-2xl font-bold text-white">
                  {loading ? "—" : statCards[3].value}
                </span>
                <span className="text-[0.58rem] text-white/40">Skills</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-display text-xl font-bold text-white">
                  {loading ? "—" : statCards[3].value}
                </span>
                <span className="text-[0.58rem] text-white/30">total skills</span>
              </div>
            </div>
          </div>
        </div>

        {/* System Settings */}
        <div className="lg:col-span-3 rounded-2xl p-5 border border-white/[0.06] bg-white/[0.02]">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-9 w-9 rounded-xl bg-violet-500/20 flex items-center justify-center">
              <Star className="h-4 w-4 text-violet-300" />
            </div>
            <h2 className="font-display text-sm font-bold tracking-[-0.02em] text-white">
              System Settings
            </h2>
          </div>
          <div className="space-y-4">
            {[
              { name: "Website Status", value: "Online", color: "text-emerald-300" },
              { name: "Maintenance Mode", value: "Off", color: "text-white/40" },
              { name: "Show 3D Avatar", value: "On", color: "text-violet-300" },
              { name: "Enable Animations", value: "On", color: "text-sky-300" },
            ].map((setting) => (
              <div key={setting.name} className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.08] bg-white/[0.02] p-3">
                <span className="text-sm font-medium text-white">{setting.name}</span>
                <span className={`text-[0.6rem] font-medium ${setting.color}`}>{setting.value}</span>
              </div>
            ))}
          </div>
          <Link
            href="/admin/settings"
            className="mt-4 w-full rounded-xl border border-violet-400/30 bg-gradient-to-r from-violet-500/10 to-indigo-500/10 text-violet-200 px-4 py-2.5 text-[0.65rem] font-medium text-center block transition-all hover:bg-violet-500/20 hover:border-violet-400/50"
          >
            Update Settings
          </Link>
        </div>
      </div>
    </div>
  );
}

function projectsSummary(cards: ReturnType<typeof buildCards>): string {
  return `${cards[0].value} total · ${cards[1].value} published · ${cards[2].value} draft`;
}
