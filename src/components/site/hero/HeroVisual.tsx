"use client";

import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import type { HeroSettings } from "@/lib/content/types";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { StaticAvatar } from "./StaticAvatar";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[hero] 3D scene failed, using the static fallback.", error, info);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(context);
  } catch {
    return false;
  }
}

const cards = [
  {
    icon: "react",
    label: "React",
    meta: "Interface",
    className: "left-[-3%] top-[14%] sm:left-[1%] lg:left-[-6%]",
    delay: "0s",
    hideOnMobile: false,
  },
  {
    icon: "nextdotjs",
    label: "Next.js",
    meta: "Framework",
    className: "right-[0%] top-[10%] sm:right-[3%]",
    delay: "1.1s",
    hideOnMobile: false,
  },
  {
    icon: "typescript",
    label: "TypeScript",
    meta: "Types",
    className: "right-[-2%] top-[48%]",
    delay: "2.2s",
    hideOnMobile: true,
  },
  {
    icon: "nodedotjs",
    label: "Node.js",
    meta: "Backend",
    className: "bottom-[17%] left-[-2%]",
    delay: "1.7s",
    hideOnMobile: true,
  },
  {
    icon: "postgresql",
    label: "PostgreSQL",
    meta: "Database",
    className: "bottom-[9%] right-[1%]",
    delay: "0.7s",
    hideOnMobile: true,
  },
];

export function HeroVisual({ hero }: { hero: HeroSettings }) {
  const reduced = useReducedMotion();
  const container = useRef<HTMLDivElement>(null);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [effects, setEffects] = useState(false);

  useEffect(() => {
    const timer = globalThis.setTimeout(() => {
      setWebgl(supportsWebGL());
      const cores = navigator.hardwareConcurrency ?? 4;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
      setEffects(cores >= 6 && memory >= 4 && window.devicePixelRatio <= 2);
    }, 0);
    return () => globalThis.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const element = container.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      const timer = globalThis.setTimeout(() => setVisible(true), 0);
      return () => globalThis.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect();
          if ("requestIdleCallback" in window) {
            window.requestIdleCallback(() => setVisible(true), { timeout: 600 });
          } else {
            globalThis.setTimeout(() => setVisible(true), 120);
          }
        }
      },
      { rootMargin: "180px", threshold: 0.05 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const showScene = Boolean(
    hero.show3d && webgl && !reduced && visible,
  );

  return (
    <div
      ref={container}
      className="hero-canvas-shell relative mx-auto aspect-[10/11] w-full max-w-[560px] lg:max-w-none"
    >
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          ready && showScene ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden={ready && showScene}
      >
        <StaticAvatar />
      </div>

      {showScene ? (
        <SceneBoundary
          key={`${hero.avatarMode}-${hero.avatarMediaId ?? "procedural"}`}
          fallback={
            <div className="absolute inset-0">
              <StaticAvatar />
            </div>
          }
        >
          <div
            className={`absolute inset-0 transition-opacity duration-700 ${
              ready ? "opacity-100" : "opacity-0"
            }`}
          >
            <HeroScene
              avatarMode={hero.avatarMode}
              avatarMediaId={hero.avatarMediaId}
              avatarScale={hero.avatarScale}
              avatarRotation={hero.avatarRotation}
              avatarPositionY={hero.avatarPositionY}
              particles={hero.particles}
              floatingIcons={hero.floatingIcons}
              autoRotate={hero.autoRotate}
              animationIntensity={hero.animationIntensity}
              scrollAnimation={hero.scrollAnimation}
              effects={effects}
              active={visible}
              onReady={() => setReady(true)}
            />
          </div>
        </SceneBoundary>
      ) : null}

      {hero.floatingIcons ? (
        <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
          {cards.map((card) => (
            <div
              key={card.label}
              className={`absolute ${card.className} ${
                card.hideOnMobile ? "hidden sm:flex" : "flex"
              } animate-float items-center gap-2.5 rounded-2xl border border-white/[0.13] bg-[#0b1024]/75 px-3 py-2.5 shadow-[0_18px_50px_rgba(2,6,23,0.45)] backdrop-blur-xl`}
              style={{ animationDelay: card.delay }}
            >
              <span className="grid h-8 w-8 place-items-center rounded-xl border border-white/10 bg-white/[0.05]">
                <BrandIcon name={card.icon} className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[0.72rem] font-bold leading-none text-white">
                  {card.label}
                </span>
                <span className="mt-1 block font-mono text-[0.55rem] uppercase tracking-[0.12em] text-white/40">
                  {card.meta}
                </span>
              </span>
            </div>
          ))}
        </div>
      ) : null}

      <div className="pointer-events-none absolute right-2 top-0 z-20 flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#0a0f22]/80 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-white/60 backdrop-blur-xl sm:right-4">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </span>
        Interactive 3D
      </div>

      {showScene ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-1 z-20 flex justify-center">
          <span className="rounded-full border border-white/[0.1] bg-[#060a18]/80 px-3.5 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/40 backdrop-blur-xl">
            Move cursor · Click avatar
          </span>
        </div>
      ) : null}

      <span className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l border-t border-violet-400/40" />
      <span className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r border-t border-sky-400/30" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-sky-400/30" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r border-violet-400/40" />
    </div>
  );
}
