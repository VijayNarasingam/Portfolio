import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import type {
  ProfileContent,
  SiteSettings,
  SocialLinkContent,
} from "@/lib/content/types";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { HeroActions } from "@/components/site/hero/HeroActions";
import { HeroVisual } from "@/components/site/hero/HeroVisual";

const marqueeTech = [
  "react",
  "nextdotjs",
  "typescript",
  "nodedotjs",
  "postgresql",
  "tailwindcss",
  "git",
  "figma",
  "vercel",
  "docker",
  "python",
  "java",
];

export function HeroSection({
  profile,
  settings,
  socialLinks,
}: {
  profile: ProfileContent;
  settings: SiteSettings;
  socialLinks: SocialLinkContent[];
}) {
  const stats = settings.stats.slice(0, 3);

  return (
    <section
      id="top"
      className="hero-bg relative overflow-hidden pb-8 pt-28 sm:pt-32 lg:pb-10 lg:pt-24"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-70" />
      <div className="noise" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-400/25 to-transparent" />

      <div className="container-wide relative">
        <div className="grid items-center gap-6 lg:grid-cols-[1.02fr_1fr] lg:gap-2">
          <div className="relative z-10 max-w-2xl">
            <div className="rise" style={{ animationDelay: "0.05s" }}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-300/20 bg-emerald-400/[0.07] px-3.5 py-1.5 text-[0.7rem] font-semibold text-emerald-200/90 backdrop-blur-xl">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                {settings.hero.badge}
              </span>
            </div>

            <div className="rise mt-7" style={{ animationDelay: "0.12s" }}>
              <span className="eyebrow flex items-center gap-3">
                <span className="h-px w-8 bg-gradient-to-r from-violet-400/80 to-transparent" />
                {settings.hero.eyebrow}
              </span>
              <h1 className="display mt-3 text-[clamp(3.5rem,8.6vw,6.6rem)] font-extrabold">
                <span className="block gradient-text">{profile.firstName}</span>
                <span className="block text-white">
                  {profile.name.split(" ").slice(1).join(" ") || profile.name}
                  <span className="text-violet-400">.</span>
                </span>
              </h1>
            </div>

            <div className="rise mt-6" style={{ animationDelay: "0.2s" }}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-sky-300/80">
                  {profile.title}
                </span>
                <span className="h-1 w-1 rounded-full bg-white/20" />
                <span className="text-[0.78rem] text-white/45">
                  Design-minded engineering
                </span>
                <span className="hidden h-1 w-1 rounded-full bg-white/20 sm:block" />
                <span className="hidden items-center gap-1.5 text-[0.72rem] text-white/35 sm:flex">
                  <Sparkles className="h-3 w-3 text-violet-300" />
                  Three.js / R3F
                </span>
              </div>
              <p className="mt-4 max-w-[34rem] text-[0.92rem] leading-7 text-white/58 sm:text-base sm:leading-8">
                {profile.intro}
              </p>
            </div>

            <div className="rise mt-7" style={{ animationDelay: "0.28s" }}>
              <HeroActions
                hero={{
                  primaryCta: settings.hero.primaryCta,
                  secondaryCta: settings.hero.secondaryCta,
                  contactCta: settings.hero.contactCta,
                  badge: settings.hero.badge,
                }}
                profile={{
                  initials: profile.initials,
                  name: profile.name,
                  title: profile.title,
                  profileInfo: profile.profileInfo.slice(0, 2),
                }}
              />
            </div>

            {stats.length ? (
              <div
                className="rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/[0.08] pt-6"
                style={{ animationDelay: "0.36s" }}
              >
                {stats.map((stat) => (
                  <div key={stat.id} className="flex items-center gap-3">
                    <span className="font-display text-2xl font-bold tracking-[-0.04em] text-white sm:text-[1.7rem]">
                      {stat.value}
                    </span>
                    <span className="max-w-[7.5rem] text-[0.66rem] leading-4 text-white/40">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}

            {socialLinks.length ? (
              <div
                className="rise mt-6 flex flex-wrap items-center gap-2"
                style={{ animationDelay: "0.44s" }}
              >
                <span className="mr-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-white/30">
                  Find me
                </span>
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/[0.1] bg-white/[0.02] text-white/45 transition-all hover:-translate-y-0.5 hover:border-violet-400/40 hover:text-white"
                    aria-label={social.label}
                  >
                    <BrandIcon name={social.icon} className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="rise relative lg:-mr-4" style={{ animationDelay: "0.18s" }}>
            <HeroVisual hero={settings.hero} />
          </div>
        </div>

        <div className="mt-6 border-y border-white/[0.07] py-3.5 sm:mt-8">
          <div className="marquee-mask overflow-hidden">
            <div className="marquee-track gap-8">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="flex shrink-0 items-center gap-8"
                  aria-hidden={copy === 1}
                >
                  {marqueeTech.map((tech) => (
                    <span
                      key={`${copy}-${tech}`}
                      className="flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-white/30"
                    >
                      <BrandIcon name={tech} className="h-3.5 w-3.5 opacity-70" />
                      {tech === "nextdotjs"
                        ? "Next.js"
                        : tech === "nodedotjs"
                          ? "Node.js"
                          : tech === "postgresql"
                            ? "PostgreSQL"
                            : tech === "tailwindcss"
                              ? "Tailwind"
                              : tech}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pb-2">
          <Link
            href="#about"
            className="group flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/35 transition-colors hover:text-white/70"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/[0.1] transition-colors group-hover:border-violet-400/40">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
            Scroll to explore
          </Link>
          <Link
            href="/resume"
            className="flex items-center gap-2 text-[0.7rem] font-semibold text-white/35 transition-colors hover:text-white/70"
          >
            View résumé
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
