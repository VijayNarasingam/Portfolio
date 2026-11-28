import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";
import { LogoMark } from "@/components/ui/LogoMark";

export function NotFoundContent() {
  return (
    <div className="hero-bg relative flex min-h-[80vh] items-center overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
      <div className="noise" />
      <div className="container-wide relative">
        <div className="mx-auto max-w-xl text-center">
          <div className="relative mx-auto mb-7 grid h-24 w-24 place-items-center">
            <span className="absolute inset-0 animate-pulse-ring rounded-full border border-violet-400/30" />
            <span className="absolute inset-3 rounded-full border border-sky-400/20" />
            <LogoMark initials="VN" size="lg" />
          </div>
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-violet-300/60">
            Error 404
          </span>
          <h1 className="display mt-3 text-[clamp(3.5rem,10vw,6rem)] font-extrabold">
            <span className="gradient-text">Lost</span>{" "}
            <span className="text-white">in space.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/45">
            This page drifted out of orbit. The work is still here — take a different route.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-primary">
              <ArrowLeft className="h-4 w-4" />
              Back home
            </Link>
            <Link href="/projects" className="btn btn-secondary">
              Explore projects
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-6 inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/25">
            <Compass className="h-3 w-3" />
            Check the address or use the navigation
          </p>
        </div>
      </div>
    </div>
  );
}
