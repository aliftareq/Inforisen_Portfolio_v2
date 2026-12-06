"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const easeReveal = [0.22, 1, 0.36, 1] as const;
const REVEAL_DURATION = 1.3;

const DRIFT_X_DURATION = 7;
const DRIFT_Y_DURATION = 5.5;

const CLIP_FROM = "circle(0% at 50% 35%)";
const CLIP_TO = "circle(150% at 50% 35%)";

const driftTransition = {
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: "easeInOut" as const,
};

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
      <motion.div
        className="services-hero-frame-drift absolute inset-0"
        initial={false}
        animate={
          reduceMotion
            ? { x: "0%", y: "0%" }
            : {
                x: ["-6%", "6%"],
                y: ["0%", "-2.5%"],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                x: { ...driftTransition, duration: DRIFT_X_DURATION },
                y: { ...driftTransition, duration: DRIFT_Y_DURATION },
              }
        }
        style={{
          willChange: reduceMotion ? undefined : "transform",
        }}
      >
        <div className="services-hero-frame-bleed">{children}</div>
      </motion.div>
    </motion.div>
  );
}