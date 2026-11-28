import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Code2, MapPin, Sparkles } from "lucide-react";
import type { ProfileContent, SiteSettings } from "@/lib/content/types";
import { mediaUrl } from "@/lib/utils";
import { Reveal } from "@/components/site/motion/Reveal";
import { PageIntro } from "@/components/site/PageIntro";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RichText } from "@/components/ui/RichText";

function ProfileCodeCard({ profile }: { profile: ProfileContent }) {
  const image = mediaUrl(profile.aboutImageMediaId);

  if (image) {
    return (
      <div className="relative overflow-hidden rounded-[1.9rem] border border-white/[0.12] bg-[#0a0f22]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={`${profile.name} portrait`}
          className="aspect-[4/5] w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05060f] via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="font-display text-lg font-bold text-white">{profile.name}</p>
          <p className="mt-0.5 text-xs text-white/50">{profile.title}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-full bg-violet-600/15 blur-3xl" />
      <div className="glass-card overflow-hidden rounded-[1.9rem] p-1.5">
        <div className="overflow-hidden rounded-[1.55rem] border border-white/[0.06] bg-[#040814]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-300/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              <span className="ml-2 font-mono text-[0.6rem] tracking-[0.08em] text-white/30">
                profile.ts
              </span>
            </div>
            <Code2 className="h-3.5 w-3.5 text-white/25" />
          </div>

          <div className="p-4 font-mono text-[0.7rem] leading-6 sm:text-[0.76rem]">
            <p className="text-white/30">{"// who is behind the screen?"}</p>
            <p>
              <span className="text-violet-300">const</span>{" "}
              <span className="text-sky-300">developer</span>{" "}
              <span className="text-white/50">=</span>{" "}
              <span className="text-white/70">{"{"}</span>
            </p>
            <p className="pl-4 text-white/60">
              name: <span className="text-emerald-300">&quot;{profile.name}&quot;</span>,
            </p>
            <p className="pl-4 text-white/60">
              role: <span className="text-emerald-300">&quot;{profile.title}&quot;</span>,
            </p>
            <p className="pl-4 text-white/60">
              based: <span className="text-emerald-300">&quot;Krishnagiri, IN&quot;</span>,
            </p>
            <p className="pl-4 text-white/60">
              focus:{" "}
              <span className="text-emerald-300">
                &quot;{profile.profileInfo[0]?.value ?? "Full stack product engineering"}&quot;
              </span>
              ,
            </p>
            <p className="pl-4 text-white/60">
              available: <span className="text-fuchsia-300">true</span>,
            </p>
            <p className="text-white/70">{"};"}</p>
            <p className="mt-3 text-white/30">{"// always shipping, always learning"}</p>
            <p>
              <span className="text-violet-300">export default</span>{" "}
              <span className="text-sky-300">developer</span>;
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.07] bg-white/[0.015] px-4 py-2.5 font-mono text-[0.58rem] text-white/30">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              TypeScript · UTF-8
            </span>
            <span>Ln 12, Col 1</span>
          </div>
        </div>
      </div>

      <div className="absolute -right-3 top-8 hidden rounded-2xl border border-white/[0.12] bg-[#0b1024]/90 px-3.5 py-3 shadow-xl backdrop-blur-xl sm:block">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300">
            <BadgeCheck className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[0.68rem] font-bold text-white">Open to work</p>
            <p className="text-[0.56rem] text-white/40">Full-time &amp; freelance</p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 -left-3 hidden items-center gap-2 rounded-full border border-white/[0.12] bg-[#0b1024]/90 px-3.5 py-2 shadow-xl backdrop-blur-xl sm:flex">
        <MapPin className="h-3.5 w-3.5 text-sky-300" />
        <span className="text-[0.64rem] font-semibold text-white/60">
          Tamil Nadu, India
        </span>
      </div>
    </div>
  );
}

export function AboutSection({
  profile,
  settings,
}: {
  profile: ProfileContent;
  settings: SiteSettings;
}) {
  const copy = settings.sectionCopy.about;
  const paragraphs = profile.about
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .slice(0, 2);

  return (
    <section className="section-space relative">
      <div className="container-wide">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
          action={
            <Link href="/about" className="link-arrow">
              More about me
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-16">
          <Reveal className="mx-auto w-full max-w-md lg:mx-0">
            <ProfileCodeCard profile={profile} />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-violet-300" />
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-violet-200/60">
                The short version
              </span>
            </div>
            <div className="mt-4 space-y-4 text-[0.94rem] leading-7 text-white/58">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 grid gap-x-6 gap-y-4 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
              {profile.profileInfo.slice(0, 4).map((item) => (
                <div key={item.label}>
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/30">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[0.8rem] font-semibold text-white/75">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {profile.interests.slice(0, 6).map((interest) => (
                <span key={interest} className="chip">
                  {interest}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/about" className="btn btn-secondary btn-sm">
                Read my story
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/resume" className="btn btn-ghost btn-sm">
                View résumé
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function AboutPageContent({
  profile,
  settings,
}: {
  profile: ProfileContent;
  settings: SiteSettings;
}) {
  const copy = settings.sectionCopy.about;

  return (
    <>
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        aside={
          <div className="flex flex-wrap gap-2">
            {profile.profileInfo.slice(0, 3).map((item) => (
              <span key={item.label} className="chip">
                {item.value}
              </span>
            ))}
          </div>
        }
      />

      <div className="container-wide pb-16">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <ProfileCodeCard profile={profile} />
            <div className="mt-8 grid grid-cols-3 gap-2">
              {settings.stats.slice(0, 3).map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 text-center"
                >
                  <p className="font-display text-xl font-bold text-white">{stat.value}</p>
                  <p className="mt-1 text-[0.55rem] leading-3 text-white/35">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <h2 className="font-display text-2xl font-bold tracking-[-0.04em] text-white sm:text-3xl">
                A developer&apos;s approach
              </h2>
              <RichText content={profile.about} className="mt-4" />
            </Reveal>

            <Reveal delay={0.06} className="mt-10">
              <h3 className="font-display text-xl font-bold tracking-[-0.03em] text-white">
                Background
              </h3>
              <RichText content={profile.background} className="mt-3" />
            </Reveal>

            <Reveal delay={0.1} className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="glass-card rounded-2xl p-5">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-violet-300/70">
                  Interests
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {profile.interests.map((interest) => (
                    <span key={interest} className="chip chip-accent">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
              <div className="glass-card rounded-2xl p-5">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-sky-300/70">
                  Looking ahead
                </p>
                <p className="mt-3 text-[0.82rem] leading-6 text-white/55">
                  {profile.careerGoals}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="mt-10">
              <div className="grid gap-3 sm:grid-cols-2">
                {profile.profileInfo.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start justify-between gap-4 rounded-xl border border-white/[0.07] bg-white/[0.015] px-4 py-3"
                  >
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/30">
                      {item.label}
                    </span>
                    <span className="text-right text-[0.76rem] font-semibold text-white/70">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.16} className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Let&apos;s work together
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/experience" className="btn btn-secondary">
                See my experience
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}
