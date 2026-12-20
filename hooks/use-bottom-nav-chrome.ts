"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const HERO_REVEAL_OFFSET_PX = 48;
/** Fallback probe inset when the bar has not mounted yet. */
const SURFACE_PROBE_FALLBACK_PX = 120;

function readPastHero(hero: HTMLElement | null) {
  if (!hero) {
    return window.scrollY > window.innerHeight * 0.92;
  }

  return hero.getBoundingClientRect().bottom < HERO_REVEAL_OFFSET_PX;
}

function readProbeViewportY() {
  const bar = document.querySelector<HTMLElement>("[data-bottom-nav-bar]");
  if (bar) {
    const rect = bar.getBoundingClientRect();
    if (rect.height > 0) {
      return rect.top + rect.height / 2;
    }
  }

  return window.innerHeight - SURFACE_PROBE_FALLBACK_PX;
}

function readOnDarkSurface() {
  const probeY = readProbeViewportY();
  const darkSurfaces = document.querySelectorAll<HTMLElement>(
    '[data-bottom-nav-surface="dark"]',
  );

  for (const surface of darkSurfaces) {
    const rect = surface.getBoundingClientRect();
    if (probeY >= rect.top && probeY <= rect.bottom) {
      return true;
    }
  }

  return false;
}

type UseBottomNavChromeOptions = {
  revealAfterHero?: boolean;
};

/** Reveal the bar after the home hero; invert chrome over dark surfaces. */
export function useBottomNavChrome({
  revealAfterHero = false,
}: UseBottomNavChromeOptions = {}) {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(!revealAfterHero);
  const [onDarkSurface, setOnDarkSurface] = useState(false);

  useEffect(() => {
    let frame = 0;
    let resizeFrame = 0;

    const sync = () => {
      if (revealAfterHero) {
        setPastHero(readPastHero(document.getElementById("home-hero")));
      } else {
        setPastHero(true);
      }
      setOnDarkSurface(readOnDarkSurface());
    };

    const scheduleSync = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        sync();
      });
    };

    const scheduleResizeSync = () => {
      if (resizeFrame) return;
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        sync();
      });
    };

    sync();
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      sync();
    });

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleResizeSync, { passive: true });
    window.addEventListener("load", scheduleSync);

    const observer = new ResizeObserver(() => scheduleResizeSync());
    observer.observe(document.body);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleResizeSync);
      window.removeEventListener("load", scheduleSync);
      observer.disconnect();
    };
  }, [pathname, revealAfterHero]);

  return { pastHero, onDarkSurface };
}
