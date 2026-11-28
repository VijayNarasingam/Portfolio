import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getSession } from "@/lib/auth/session";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin Dashboard — Vijay Narasingam",
  robots: { index: false, follow: false },
};

const navItems = [
  { href: "/admin", label: "Dashboard", icon: "🏠" },
  { href: "/admin/profile", label: "Profile Management", icon: "👤" },
  { href: "/admin/experiences", label: "Experience", icon: "💼" },
  { href: "/admin/projects", label: "Projects", icon: "📁" },
  { href: "/admin/skills", label: "Skills", icon: "💙" },
  { href: "/admin/services", label: "Services", icon: "📨" },
  { href: "/admin/social", label: "Social Media", icon: "🔗" },
  { href: "/admin/messages", label: "Contact Management", icon: "📬" },
  { href: "/admin/settings", label: "Website Settings", icon: "⚙️" },
  { href: "/admin/media", label: "Media Library", icon: "🖼️" },
  { href: "/", label: "Preview Website", icon: "👁️", external: true },
  { href: "/admin/logout", label: "Logout", icon: "🚪" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  const pathname = typeof window !== "undefined" ? window.location.pathname : "";

  return (
    <div className="flex h-screen overflow-hidden bg-[#05060f]">
      {/* Sidebar */}
      <aside className="hidden w-72 flex-col border-r border-white/[0.06] bg-gradient-to-b from-[#0a0e22] to-[#05060f] lg:flex">
        <div className="flex items-center gap-3 px-6 py-6">
          <div className="relative flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 via-indigo-500 to-sky-500 shadow-[0_10px_30px_rgba(99,102,241,0.4)]">
            <span className="font-display text-xl font-bold tracking-[-0.08em] text-white">VN</span>
            <span className="absolute -right-1 -bottom-1 h-2 w-2 rounded-full bg-emerald-400 border-2 border-[#05060f]" />
          </div>
          <div>
            <h2 className="font-display text-sm font-bold tracking-[-0.02em] text-white">
              Vijay Narasingam
            </h2>
            <p className="text-[0.58rem] text-white/40">Admin Panel</p>
          </div>
        </div>

        <nav className="mt-4 flex flex-col gap-1 px-3">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                  active
                    ? "bg-gradient-to-r from-violet-500/20 to-indigo-500/10 text-violet-200 border border-violet-500/30 shadow-[0_0_20px_rgba(139,92,246,0.15)]"
                    : "text-white/45 hover:bg-white/[0.03] hover:text-white/80 hover:border-white/10 border-transparent",
                )}
                aria-current={active ? "page" : undefined}
              >
                <span className="w-5 text-center">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex items-center gap-3 px-6 py-6 border-t border-white/[0.06]">
          <div className="relative h-10 w-10 rounded-full border-2 border-violet-400/40 overflow-hidden">
            <Image
              src="/api/media/placeholder"
              alt="Admin"
              width={40}
              height={40}
              className="h-full w-full object-cover"
              unoptimized
            />
          </div>
          <div>
            <p className="text-sm font-bold text-white">{session?.admin.displayName ?? "Vijay Narasingam"}</p>
            <p className="text-[0.58rem] text-white/40">Administrator</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-[#05060f]">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 border-b border-white/[0.06] bg-[#05060f]/80 backdrop-blur-xl px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="lg:hidden h-10 w-10 rounded-xl border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/60 hover:text-white hover:bg-white/[0.05]"
                aria-label="Toggle sidebar"
              >
                <span className="h-[2px] w-4 bg-white rounded-full" />
              </button>
              <div>
                <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
                  Admin Dashboard
                </h1>
                <p className="text-[0.6rem] text-white/40">
                  Manage your portfolio content with ease
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="hidden sm:flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-[0.65rem] font-medium text-white/80 hover:bg-white/[0.05] transition-colors"
              >
                <span className="h-3 w-3 rounded-full border-2 border-white/20" />
                <span className="text-[0.6rem]">Live Preview</span>
                <span className="ml-0.5 h-3 w-3 flex items-center justify-center">
                  <svg className="h-1.5 w-1.5" viewBox="0 0 24 24">
                    <path d="M21 12a9 9 0 11-9 9 9 9 0 019-9zm0 2c.953 0 1.206-.004 1.435-.056a1 1 0 01.239 1.987C22.332 13.977 22 13 22 12a7 7 0 10-7 7c0-.377.023-.667.067-.987a1 1 0 011.987-.238c.186.225.438.231.747.056C20.794 13.206 21 12.953 21 12z" fill="currentColor" />
                  </svg>
                </span>
              </button>

              <button
                type="button"
                className="relative h-10 w-10 rounded-xl border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/60 hover:text-white hover:bg-white/[0.05] transition-colors"
                aria-label="Notifications"
              >
                <span className="relative">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-rose-500 border-2 border-[#05060f]" />
                </span>
              </button>

              <div className="flex items-center gap-2 pl-4 border-l border-white/[0.06]">
                <Image
                  src="/api/media/placeholder"
                  alt="User"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full border-2 border-violet-400/40 overflow-hidden object-cover"
                  unoptimized
                />
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-white">
                    {session?.admin.displayName ?? "Vijay Narasingam"}
                  </p>
                  <p className="text-[0.58rem] text-white/40">vijaynarasingam12@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="container-wide py-8 px-6 sm:px-8">{children}</main>
      </div>
    </div>
  );
}
