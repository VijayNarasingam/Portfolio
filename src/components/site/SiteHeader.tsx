"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { ProfileContent, SiteSettings, SocialLinkContent } from "@/lib/content/types";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/ui/LogoMark";
import { BrandIcon } from "@/components/ui/BrandIcon";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({
  profile,
  contactCta,
  contactEmail,
  socialLinks,
}: {
  profile: Pick<ProfileContent, "name" | "initials" | "title">;
  contactCta: SiteSettings["hero"]["contactCta"];
  contactEmail: SiteSettings["contact"]["email"];
  socialLinks: Array<Pick<SocialLinkContent, "id" | "url" | "label" | "icon">>;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(false), 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    }, 60);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "site-header fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.08] bg-[#05060f]/82 backdrop-blur-2xl"
            : "bg-transparent",
        )}
      >
        <div className="container-wide flex h-[72px] items-center justify-between gap-4 sm:h-20">
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-3"
            aria-label={`${profile.name} — home`}
          >
            <LogoMark initials={profile.initials} />
            <span className="min-w-0">
              <span className="block truncate font-display text-[0.98rem] font-bold tracking-[-0.03em] text-white">
                {profile.name}
              </span>
              <span className="mt-0.5 block truncate text-[0.66rem] font-medium tracking-[0.04em] text-white/45">
                {profile.title}
              </span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-0.5 rounded-full border border-white/[0.09] bg-[#0a0e23]/72 p-1.5 shadow-[0_10px_40px_rgba(2,6,23,0.35)] backdrop-blur-xl lg:flex"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[0.72rem] font-semibold tracking-[0.01em] transition-colors",
                    active ? "text-white" : "text-white/55 hover:text-white",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-600 via-indigo-500 to-sky-500 shadow-[0_6px_20px_rgba(99,102,241,0.32)]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/contact"
              className="btn btn-secondary btn-sm hidden sm:inline-flex"
            >
              {contactCta}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.12] bg-[#0a0e23]/75 text-white/80 backdrop-blur-xl transition-colors hover:text-white lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-[60] lg:hidden"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="absolute inset-0 bg-[#03040b]/80 backdrop-blur-2xl"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={reduced ? false : { y: -18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-3 mt-3 overflow-hidden rounded-[1.75rem] border border-white/[0.12] bg-[#070a19]/96 p-5 shadow-2xl sm:mx-6"
            >
              <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
                  <LogoMark initials={profile.initials} size="sm" />
                  <span className="font-display text-sm font-bold text-white">{profile.name}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.12] text-white/70"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-6 grid gap-1" aria-label="Mobile navigation">
                {navItems.map((item, index) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={reduced ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * index, duration: 0.25 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-2xl px-4 py-3.5 text-[0.95rem] font-semibold transition-colors",
                          active
                            ? "bg-gradient-to-r from-violet-600/25 to-sky-500/10 text-white"
                            : "text-white/65 hover:bg-white/[0.05] hover:text-white",
                        )}
                        aria-current={active ? "page" : undefined}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[0.62rem] text-white/30">
                          0{index + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-5">
                {socialLinks.slice(0, 5).map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.1] text-white/65 transition-colors hover:text-white"
                    aria-label={social.label}
                  >
                    <BrandIcon name={social.icon} className="h-4 w-4" />
                  </a>
                ))}
                <a
                  href={`mailto:${contactEmail}`}
                  className="ml-auto text-xs font-semibold text-violet-300"
                >
                  {contactEmail}
                </a>
              </div>

              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn btn-primary mt-4 w-full"
              >
                {contactCta}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
