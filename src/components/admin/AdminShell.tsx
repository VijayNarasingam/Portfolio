"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Eye,
  Folder,
  History,
  Image as ImageIcon,
  KeyRound,
  LayoutDashboard,
  Link2,
  LogOut,
  Mail,
  Menu,
  Rocket,
  Settings,
  Sparkles,
  User,
  Wrench,
  X,
} from "lucide-react";
import { cn, initialsFromName } from "@/lib/utils";
import { LogoMark } from "@/components/ui/LogoMark";
import { adminFetch, json } from "@/app/admin/api";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/profile", label: "Profile", icon: User },
  { href: "/admin/experiences", label: "Experience", icon: Briefcase },
  { href: "/admin/projects", label: "Projects", icon: Folder },
  { href: "/admin/skills", label: "Skills", icon: Sparkles },
  { href: "/admin/services", label: "Services", icon: Wrench },
  { href: "/admin/social", label: "Social Media", icon: Link2 },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon },
  { href: "/admin/settings", label: "Site Settings", icon: Settings },
  { href: "/admin/publish", label: "Publish", icon: Rocket },
  { href: "/admin/audit", label: "Audit Log", icon: History },
  { href: "/admin/password", label: "Password", icon: KeyRound },
];

export function AdminShell({
  displayName,
  username,
  children,
}: {
  displayName: string;
  username: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const initials = initialsFromName(displayName || username) || "VN";

  function isNavActive(href: string) {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  async function handlePreview() {
    setPreviewing(true);
    try {
      const res = await adminFetch<{ url?: string }>("/preview/start", {
        method: "POST",
        body: JSON.stringify({ to: "/" }),
      });
      window.open(res.url || "/", "_blank", "noopener,noreferrer");
    } catch {
      window.open("/", "_blank", "noopener,noreferrer");
    } finally {
      setPreviewing(false);
    }
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await json("/api/admin/logout", { method: "POST" });
    } finally {
      router.push("/admin/login");
      router.refresh();
    }
  }

  const navContent = (
    <>
      <div className="flex items-center justify-between px-5 py-5">
        <Link href="/admin" className="flex items-center gap-3" onClick={() => setDrawerOpen(false)}>
          <LogoMark initials={initials} size="sm" />
          <div>
            <p className="font-display text-sm font-bold tracking-[-0.02em] text-white">
              {displayName}
            </p>
            <p className="text-[0.6rem] text-white/40">Portfolio CMS</p>
          </div>
        </Link>
        <button
          type="button"
          className="lg:hidden grid h-8 w-8 place-items-center rounded-lg border border-white/[0.1] text-white/60 hover:text-white"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4 space-y-0.5" aria-label="Admin navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isNavActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setDrawerOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-[0.8rem] font-medium transition-all",
                active
                  ? "border-violet-500/30 bg-gradient-to-r from-violet-500/20 to-indigo-500/10 text-violet-100 shadow-[0_0_20px_rgba(139,92,246,0.14)]"
                  : "border-transparent text-white/50 hover:bg-white/[0.04] hover:text-white/85",
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/[0.06] p-4 space-y-3">
        <div className="flex items-center gap-3">
          <LogoMark initials={initials} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-white">{displayName}</p>
            <p className="truncate text-[0.6rem] text-white/40">@{username}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-xs font-semibold text-white/60 transition-colors hover:border-rose-400/30 hover:bg-rose-500/10 hover:text-rose-200 disabled:opacity-50"
        >
          <LogOut className="h-3.5 w-3.5" />
          {loggingOut ? "Signing out…" : "Sign out"}
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[#05060f]">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/[0.06] bg-gradient-to-b from-[#0a0e22] to-[#05060f] lg:flex">
        {navContent}
      </aside>

      {drawerOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex w-64 flex-col border-r border-white/[0.08] bg-[#070a19]">
            {navContent}
          </aside>
        </div>
      ) : null}

      <div className="flex-1 overflow-y-auto bg-[#05060f]">
        <header className="sticky top-0 z-20 border-b border-white/[0.06] bg-[#05060f]/85 px-6 py-4 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-white/70 hover:bg-white/[0.05] hover:text-white lg:hidden"
                aria-label="Open navigation"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div>
                <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
                  Admin Console
                </h1>
                <p className="text-[0.65rem] text-white/40">
                  Manage portfolio content &amp; publishing
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePreview}
                disabled={previewing}
                className="flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-3 py-2 text-xs font-medium text-white/80 transition-colors hover:border-violet-400/30 hover:bg-white/[0.06] disabled:opacity-50"
              >
                <Eye className="h-3.5 w-3.5 text-violet-300" />
                <span>{previewing ? "Opening…" : "Live Preview"}</span>
              </button>
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] px-3 py-2 text-xs font-medium text-white/55 transition-colors hover:text-white"
              >
                View Live Site
              </Link>
            </div>
          </div>
        </header>

        <main className="container-wide px-6 py-8 sm:px-8">{children}</main>
      </div>
    </div>
  );
}
