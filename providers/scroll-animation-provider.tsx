"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

type ScrollAnimationProviderProps = {
  children: ReactNode;
};

/**
 * Keeps GSAP ScrollTrigger in sync with native document scroll (replaces Lenis
 * `on("scroll", ScrollTrigger.update)` after SmoothScrollProvider was removed).
 */
export function ScrollAnimationProvider({
  children,
}: ScrollAnimationProviderProps) {
  useEffect(() => {
    let raf = 0;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        ScrollTrigger.update();
      });
    };

    const onResize = () => {
      ScrollTrigger.refresh();
    };

    ScrollTrigger.refresh();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return children;
}