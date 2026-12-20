"use client";

import { useEffect, useState } from "react";

const HERO_REVEAL_OFFSET_PX = 48;
/** Document Y just above the fixed bar (avoid hitting the nav in elementFromPoint). */
const SURFACE_PROBE_INSET_PX = 120;

function getDocumentTop(element: HTMLElement) {
  return element.getBoundingClientRect().top + window.scrollY;
}

function readPastHero(hero: HTMLElement | null) {
  if (!hero) {
    return window.scrollY > window.innerHeight * 0.92;
  }

  return hero.getBoundingClientRect().bottom < HERO_REVEAL_OFFSET_PX;
}

function readOnDarkSurface() {
  const probeDocY = window.scrollY + window.innerHeight - SURFACE_PROBE_INSET_PX;
  const darkSections = document.querySelectorAll<HTMLElement>(
    'main section[data-bottom-nav-surface="dark"]',
  );

  for (const section of darkSections) {
    const top = getDocumentTop(section);
    const bottom = top + section.offsetHeight;
    if (probeDocY >= top && probeDocY <= bottom) {
      return true;
    }
  }

  return false;
}

/** Home: reveal bottom bar after hero; invert chrome on dark sections (e.g. Projects). */
export function useHomeBottomNavChrome() {
  const [pastHero, setPastHero] = useState(false);
  const [onDarkSurface, setOnDarkSurface] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home-hero");

    const sync = () => {
      setPastHero(readPastHero(hero));
      setOnDarkSurface(readOnDarkSurface());
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return { pastHero, onDarkSurface };
}