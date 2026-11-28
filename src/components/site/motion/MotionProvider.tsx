"use client";

import { createContext, useContext, useMemo } from "react";
import { useReducedMotion } from "framer-motion";
import type { AnimationSettings } from "@/lib/content/types";
import { SmoothScroll } from "./SmoothScroll";

type MotionContextValue = {
  enabled: boolean;
  reveal: boolean;
  particles: boolean;
  floatingIcons: boolean;
  smoothScroll: boolean;
  reduced: boolean;
};

const MotionContext = createContext<MotionContextValue>({
  enabled: false,
  reveal: false,
  particles: false,
  floatingIcons: false,
  smoothScroll: false,
  reduced: true,
});

export function MotionProvider({
  settings,
  children,
}: {
  settings: AnimationSettings;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();

  const value = useMemo<MotionContextValue>(() => {
    const enabled = Boolean(settings.enabled && !reduced);
    return {
      enabled,
      reveal: Boolean(enabled && settings.revealOnScroll),
      particles: Boolean(enabled && settings.particles),
      floatingIcons: Boolean(enabled && settings.floatingIcons),
      smoothScroll: Boolean(enabled && settings.smoothScroll),
      reduced: Boolean(reduced),
    };
  }, [settings, reduced]);

  return (
    <MotionContext.Provider value={value}>
      <SmoothScroll enabled={value.smoothScroll} />
      {children}
    </MotionContext.Provider>
  );
}

export function useMotionSettings() {
  return useContext(MotionContext);
}
