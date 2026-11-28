import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { ProfileContent, SiteSettings, SocialLinkContent } from "@/lib/content/types";
import { LogoMark } from "@/components/ui/LogoMark";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Reveal } from "@/components/site/motion/Reveal";

const footerNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter({
  profile,
  settings,
  socialLinks,
}: {
  profile: ProfileContent;
  settings: SiteSettings;
  socialLinks: SocialLinkContent[];
}) {
  const year = new Date().getFullYear();
  const copyright = settings.footer.copyright.replace("{year}", String(year));

  return (
    <footer className="site-footer relative overflow-hidden pb-8 pt-4">
      <div className="container-wide">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.1] bg-gradient-to-br from-[#131a3b]/90 via-[#0a0e24]/95 to-[#071226]/90 p-6 shadow-[0_30px_100px_rgba(2,6,23,0.45)] sm:p-9 lg:p-11">
            <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 left-10 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-px w-8 bg-gradient-to-r from-violet-400 to-transparent" />
                  <span className="eyebrow">Next step</span>
                </div>
                <h2 className="max-w-xl font-display text-3xl font-bold leading-[0.98] tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
                  Let&apos;s build something{" "}
                  <span className="gradient-text">that feels considered.</span>
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-7 text-white/55">
                  {settings.footer.tagline}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href="/contact" className="btn btn-primary">
                    Get In Touch
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a href={`mailto:${settings.contact.email}`} className="btn btn-secondary">
                    <Mail className="h-4 w-4" />
                    Email me
                  </a>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="grid gap-2.5 text-sm">
                  <a
                    href={`mailto:${settings.contact.email}`}
                    className="flex items-center gap-3 text-white/70 transition-colors hover:text-white"
                  >
                    <span className="icon-tile h-9 w-9 rounded-xl">
                      <Mail className="h-4 w-4 text-violet-300" />
                    </span>
                    {settings.contact.email}
                  </a>
                  {settings.contact.phone ? (
                    <a
                      href={`tel:${settings.contact.phone.replace(/\s+/g, "")}`}
                      className="flex items-center gap-3 text-white/70 transition-colors hover:text-white"
                    >
                      <span className="icon-tile h-9 w-9 rounded-xl">
                        <Phone className="h-4 w-4 text-sky-300" />
                      </span>
                      {settings.contact.phone}
                    </a>
                  ) : null}
                  <span className="flex items-center gap-3 text-white/55">
                    <span className="icon-tile h-9 w-9 rounded-xl">
                      <MapPin className="h-4 w-4 text-emerald-300" />
                    </span>
                    {settings.contact.location}
                  </span>
                </div>

                {socialLinks.length ? (
                  <div className="flex flex-wrap gap-2">
                    {socialLinks.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.11] bg-white/[0.03] text-white/60 transition-all hover:-translate-y-0.5 hover:border-violet-400/40 hover:text-white"
                        aria-label={social.label}
                      >
                        <BrandIcon name={social.icon} className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 md:grid-cols-[1.2fr_1fr_auto] md:items-start">
          <div className="flex items-start gap-3">
            <LogoMark initials={profile.initials} size="sm" />
            <div>
              <p className="font-display text-sm font-bold text-white">{profile.name}</p>
              <p className="mt-1 text-xs text-white/45">{profile.title}</p>
              <p className="mt-3 max-w-xs text-[0.72rem] leading-5 text-white/35">
                {profile.intro}
              </p>
              <p className="mt-2 max-w-xs text-[0.68rem] leading-5 text-white/30">
                {settings.contact.location}
              </p>
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-white/50 sm:grid-cols-3" aria-label="Footer navigation">
            {footerNav.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href="#top"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/[0.1] px-4 py-2 text-xs font-semibold text-white/55 transition-colors hover:border-violet-400/30 hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.06] pt-5 text-[0.68rem] text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <p>{copyright}</p>
          <p className="font-mono tracking-[0.04em]">
            Built with Next.js, Three.js &amp; PostgreSQL
          </p>
        </div>
      </div>
    </footer>
  );
}
