import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import type { ServiceContent, SiteSettings } from "@/lib/content/types";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { PageIntro } from "@/components/site/PageIntro";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/site/motion/Reveal";

function ServiceCard({ service, index }: { service: ServiceContent; index: number }) {
  return (
    <article className="glass-card card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl p-5 sm:p-6">
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-violet-600/10 blur-2xl transition-opacity group-hover:opacity-100" />
      <div className="flex items-start justify-between gap-3">
        <span className="icon-tile">
          <BrandIcon name={service.icon} className="h-5 w-5 text-violet-300" />
        </span>
        <span className="font-mono text-[0.58rem] tracking-[0.1em] text-white/20">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-5 font-display text-[1.05rem] font-bold tracking-[-0.03em] text-white">
        {service.title}
      </h3>
      <p className="mt-2 text-[0.78rem] leading-6 text-white/45">{service.description}</p>

      {service.features.length ? (
        <ul className="mt-4 grid gap-1.5 border-t border-white/[0.07] pt-4">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-[0.7rem] text-white/45"
            >
              <Check className="h-3 w-3 shrink-0 text-emerald-300/70" />
              {feature}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

export function ServicesSection({
  services,
  settings,
}: {
  services: ServiceContent[];
  settings: SiteSettings;
}) {
  const copy = settings.sectionCopy.services;
  const featured = services.slice(0, 3);

  return (
    <section className="section-space relative">
      <div className="pointer-events-none absolute left-0 top-1/3 h-64 w-64 rounded-full bg-violet-600/[0.07] blur-3xl" />
      <div className="container-wide relative">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
          action={
            <Link href="/services" className="link-arrow">
              All services
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.04}>
              <ServiceCard service={service} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesPageContent({
  services,
  settings,
}: {
  services: ServiceContent[];
  settings: SiteSettings;
}) {
  const copy = settings.sectionCopy.services;

  return (
    <>
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        aside={
          <span className="chip chip-accent">
            <Sparkles className="h-3 w-3" />
            {services.length} services
          </span>
        }
      />
      <div className="container-wide pb-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.03}>
              <ServiceCard service={service} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-r from-[#131a3b]/90 via-[#0a0e24]/90 to-[#071226]/90 p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full bg-sky-500/15 blur-3xl" />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-sky-200/60">
                  Have something in mind?
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.04em] text-white">
                  Tell me what you&apos;re building.
                </h2>
                <p className="mt-2 max-w-xl text-[0.82rem] leading-6 text-white/45">
                  Whether it is a new product, an interface that needs another pair of hands,
                  or a backend that needs structure — I would like to hear about it.
                </p>
              </div>
              <Link href="/contact" className="btn btn-primary shrink-0">
                Start a conversation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
