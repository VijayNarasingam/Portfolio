import Link from "next/link";
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Sparkles,
} from "lucide-react";
import type {
  ProfileContent,
  SiteSettings,
  SocialLinkContent,
} from "@/lib/content/types";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { PageIntro } from "@/components/site/PageIntro";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/site/motion/Reveal";
import { ContactForm } from "./ContactForm";

function contactRows(settings: SiteSettings) {
  return [
    {
      label: "Email",
      value: settings.contact.email,
      href: `mailto:${settings.contact.email}`,
      icon: Mail,
      accent: "text-violet-300",
      hint: "Best for detailed messages",
    },
    settings.contact.phone
      ? {
          label: "Phone",
          value: settings.contact.phone,
          href: `tel:${settings.contact.phone.replace(/\s+/g, "")}`,
          icon: Phone,
          accent: "text-sky-300",
          hint: "Available on weekdays",
        }
      : null,
    {
      label: "Location",
      value: settings.contact.location,
      href: null,
      icon: MapPin,
      accent: "text-emerald-300",
      hint: "Open to remote work",
    },
  ].filter(Boolean) as Array<{
    label: string;
    value: string;
    href: string | null;
    icon: typeof Mail;
    accent: string;
    hint: string;
  }>;
}

function ContactChannels({ settings }: { settings: SiteSettings }) {
  return (
    <div className="grid gap-2.5">
      {contactRows(settings).map((row) => {
        const Icon = row.icon;
        const inner = (
          <>
            <span className="icon-tile h-10 w-10 shrink-0 rounded-xl">
              <Icon className={`h-4 w-4 ${row.accent}`} />
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/30">
                {row.label}
              </span>
              <span className="mt-0.5 block truncate text-[0.82rem] font-semibold text-white/75">
                {row.value}
              </span>
              <span className="mt-0.5 block text-[0.6rem] text-white/30">{row.hint}</span>
            </span>
            {row.href ? (
              <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-white/25" />
            ) : null}
          </>
        );

        return row.href ? (
          <a
            key={row.label}
            href={row.href}
            className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-3 transition-all hover:-translate-y-0.5 hover:border-violet-400/30 hover:bg-white/[0.04]"
          >
            {inner}
          </a>
        ) : (
          <div
            key={row.label}
            className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-3"
          >
            {inner}
          </div>
        );
      })}
    </div>
  );
}

function SocialRow({ socialLinks }: { socialLinks: SocialLinkContent[] }) {
  if (!socialLinks.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {socialLinks.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.02] px-3 py-1.5 text-[0.65rem] font-semibold text-white/50 transition-all hover:-translate-y-0.5 hover:border-violet-400/30 hover:text-white"
        >
          <BrandIcon name={social.icon} className="h-3.5 w-3.5" />
          {social.label}
        </a>
      ))}
    </div>
  );
}

export function ContactSection({
  settings,
  socialLinks,
}: {
  settings: SiteSettings;
  socialLinks: SocialLinkContent[];
}) {
  const copy = settings.sectionCopy.contact;

  return (
    <section className="section-space relative">
      <div className="container-wide">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />
        <Reveal className="mt-9">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.1] bg-gradient-to-br from-[#131a3b]/90 via-[#0a0e24]/95 to-[#071226]/90 p-6 shadow-[0_30px_100px_rgba(2,6,23,0.45)] sm:p-9">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/[0.07] px-3 py-1.5 text-[0.66rem] font-semibold text-emerald-200/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {settings.contact.availability}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-3xl">
                  Have a project in mind?
                  <br />
                  <span className="gradient-text">Let&apos;s make it real.</span>
                </h3>
                <p className="mt-3 max-w-md text-[0.85rem] leading-7 text-white/50">
                  Send a short note about the role, product or problem. I read every message
                  and reply personally.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link href="/contact" className="btn btn-primary">
                    Start a conversation
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a href={`mailto:${settings.contact.email}`} className="btn btn-secondary">
                    <Mail className="h-4 w-4" />
                    Email directly
                  </a>
                </div>
                <p className="mt-4 flex items-center gap-1.5 text-[0.62rem] text-white/30">
                  <Clock3 className="h-3 w-3" />
                  {settings.contact.responseTime}
                </p>
              </div>
              <div>
                <ContactChannels settings={settings} />
                <div className="mt-4">
                  <SocialRow socialLinks={socialLinks} />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactPageContent({
  profile,
  settings,
  socialLinks,
}: {
  profile: ProfileContent;
  settings: SiteSettings;
  socialLinks: SocialLinkContent[];
}) {
  const copy = settings.sectionCopy.contact;

  return (
    <>
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        aside={
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/[0.06] px-3.5 py-2 text-[0.68rem] font-semibold text-emerald-200/80">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Available
          </span>
        }
      />
      <div className="container-wide pb-16">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <ContactForm successMessage={settings.contact.successMessage} />

          <div className="grid content-start gap-4">
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-violet-300" />
                <h2 className="font-display text-base font-bold tracking-[-0.02em] text-white">
                  Contact details
                </h2>
              </div>
              <div className="mt-4">
                <ContactChannels settings={settings} />
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-sky-300" />
                <h2 className="font-display text-base font-bold tracking-[-0.02em] text-white">
                  Good to know
                </h2>
              </div>
              <div className="mt-3 grid gap-3">
                <div>
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/30">
                    Availability
                  </p>
                  <p className="mt-1 text-[0.78rem] leading-6 text-white/55">
                    {settings.contact.availability}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/30">
                    Response time
                  </p>
                  <p className="mt-1 text-[0.78rem] leading-6 text-white/55">
                    {settings.contact.responseTime}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/30">
                    Based in
                  </p>
                  <p className="mt-1 text-[0.78rem] leading-6 text-white/55">
                    {settings.contact.location}
                  </p>
                </div>
              </div>
              <div className="mt-4 border-t border-white/[0.08] pt-4">
                <SocialRow socialLinks={socialLinks} />
              </div>
            </div>

            <div className="rounded-2xl border border-violet-400/20 bg-violet-500/[0.06] p-5">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-violet-200/60">
                Prefer email?
              </p>
              <a
                href={`mailto:${settings.contact.email}`}
                className="mt-2 block break-all text-[0.85rem] font-semibold text-violet-200 transition-colors hover:text-white"
              >
                {settings.contact.email}
              </a>
              <p className="mt-2 text-[0.68rem] leading-5 text-white/35">
                {profile.name} · {profile.title}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
