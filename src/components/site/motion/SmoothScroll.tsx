"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

export function SmoothScroll({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const refreshRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    let disposed = false;
    let cleanup: (() => void) | undefined;

    void Promise.all([
      import("lenis"),
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]).then(([{ default: LenisCtor }, { default: gsap }, { ScrollTrigger }]) => {
      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new LenisCtor({
        lerp: 0.09,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.15,
        smoothWheel: true,
        syncTouch: false,
      });
      lenisRef.current = lenis;

      const onScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onScroll);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const onAnchorClick = (event: MouseEvent) => {
        const target = event.target as HTMLElement | null;
        const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
        if (!anchor) return;
        const hash = anchor.getAttribute("href");
        if (!hash || hash === "#") return;
        const element = document.querySelector(hash);
        if (!element) return;
        event.preventDefault();
        lenis.scrollTo(element as HTMLElement, { offset: -84, duration: 1.1 });
        window.history.replaceState(null, "", hash);
      };

      document.addEventListener("click", onAnchorClick);

      const refresh = () => ScrollTrigger.refresh();
      refreshRef.current = refresh;
      window.addEventListener("load", refresh);
      const timer = window.setTimeout(refresh, 350);

      cleanup = () => {
        window.clearTimeout(timer);
        window.removeEventListener("load", refresh);
        document.removeEventListener("click", onAnchorClick);
        lenis.off("scroll", onScroll);
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
        refreshRef.current = null;
      };
    });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
    const timer = window.setTimeout(() => refreshRef.current?.(), 160);
    return () => window.clearTimeout(timer);
  }, [pathname, enabled]);

  return null;
}
