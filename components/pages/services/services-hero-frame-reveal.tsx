"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { ServicesHeroSkyDrift } from "@/components/pages/services/services-hero-sky-drift";

const easeReveal = [0.22, 1, 0.36, 1] as const;
const REVEAL_DURATION = 1.3;

const CLIP_FROM = "circle(0% at 50% 35%)";
const CLIP_TO = "circle(150% at 50% 35%)";

type ServicesHeroFrameRevealProps = {
  children: ReactNode;
  /** When false, hold the radial mask closed until the hero is in view */
  active?: boolean;
};

/**
 * Sky-only viewport: radial mount reveal + scaled bleed canvas so drift never
 * slices on the left/right. Foreground copy and pills are outside this tree.
 */
export function ServicesHeroFrameReveal({
  children,
  active = true,
}: ServicesHeroFrameRevealProps) {
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion || active;

  return (
    <motion.div
      className="services-hero-frame-viewport pointer-events-none absolute inset-0 z-0 isolate"
      initial={reduceMotion ? false : { clipPath: CLIP_FROM }}
      animate={{ clipPath: reveal ? CLIP_TO : CLIP_FROM }}
      transition={{
        duration: REVEAL_DURATION,
        ease: easeReveal,
      }}
      style={{
        willChange: reduceMotion ? undefined : "clip-path",
      }}
    >
      <ServicesHeroSkyDrift
        active={active}
        className="services-hero-frame-drift absolute inset-0"
      >
        <div className="services-hero-frame-bleed absolute inset-0">{children}</div>
      </ServicesHeroSkyDrift>
    </motion.div>
  );
}