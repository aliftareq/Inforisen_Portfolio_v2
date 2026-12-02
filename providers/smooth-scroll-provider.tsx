"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { frame } from "motion";
import { useReducedMotion } from "motion/react";
import { useEffect, type ReactNode } from "react";

function LenisMotionScrollBridge() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    return lenis.on("scroll", () => {
      frame.update(() => {}, false);
      window.dispatchEvent(new Event("scroll"));
    });
  }, [lenis]);

  return null;
}

type SmoothScrollProviderProps = {
  children: ReactNode;
};

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return children;
  }

  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1.5,
      }}
    >
      <LenisMotionScrollBridge />
      {children}
    </ReactLenis>
  );
}