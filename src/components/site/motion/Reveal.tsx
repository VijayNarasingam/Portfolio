"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { useMotionSettings } from "./MotionProvider";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  duration = 0.85,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  as?: "div" | "section" | "article";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const { reveal, reduced } = useMotionSettings();

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (!element || !reveal || reduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        element,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        },
      );
    }, element);

    return () => context.revert();
  }, [delay, duration, reveal, reduced, y]);

  return (
    <Tag
      ref={ref as never}
      className={cn(className)}
      data-reveal
      style={reveal && !reduced ? { willChange: "transform, opacity" } : undefined}
    >
      {children}
    </Tag>
  );
}
