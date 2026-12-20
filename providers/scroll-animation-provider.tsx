"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

type ScrollAnimationProviderProps = {
  children: ReactNode;
};

const POLL_MS = 400;
const POLL_MAX_MS = 60_000;

/**
 * Keeps GSAP ScrollTrigger in sync with native document scroll. Attaches the
 * scroll listener only after at least one ScrollTrigger exists so lightweight
 * routes (blog, legal) avoid per-frame scroll work.
 */
export function ScrollAnimationProvider({
  children,
}: ScrollAnimationProviderProps) {
  useEffect(() => {
    let raf = 0;
    let scrollListening = false;
    let pollTimer: ReturnType<typeof setInterval> | undefined;
    const pollStartedAt = Date.now();

    const onScroll = () => {
      if (ScrollTrigger.getAll().length === 0) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        ScrollTrigger.update();
      });
    };

    const onResize = () => {
      if (ScrollTrigger.getAll().length === 0) return;
      ScrollTrigger.refresh();
    };

    const attachScrollIfNeeded = () => {
      if (scrollListening) return;
      if (ScrollTrigger.getAll().length === 0) return;
      scrollListening = true;
      if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = undefined;
      }
      ScrollTrigger.refresh();
      window.addEventListener("scroll", onScroll, { passive: true });
    };

    pollTimer = setInterval(() => {
      attachScrollIfNeeded();
      if (
        scrollListening ||
        Date.now() - pollStartedAt > POLL_MAX_MS
      ) {
        if (pollTimer) clearInterval(pollTimer);
        pollTimer = undefined;
      }
    }, POLL_MS);

    attachScrollIfNeeded();
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      if (pollTimer) clearInterval(pollTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return children;
}