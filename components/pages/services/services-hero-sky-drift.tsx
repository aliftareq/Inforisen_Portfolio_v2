"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const driftTransition = {
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: "easeInOut" as const,
};

const DRIFT_X_DURATION = 7;
const DRIFT_Y_DURATION = 5.5;

type ServicesHeroSkyDriftProps = {
  children: ReactNode;
  /** When false, hold drift at rest until hero is in view */
  active?: boolean;
  className?: string;
};

/** Shared slow pan — cloud frame + ASCII layer stay in sync */
export function ServicesHeroSkyDrift({
  children,
  active = true,
  className,
}: ServicesHeroSkyDriftProps) {
  const reduceMotion = useReducedMotion();
  const driftOff = reduceMotion || !active;

  return (
    <motion.div
      className={className}
      initial={false}
      animate={
        driftOff
          ? { x: "0%", y: "0%" }
          : {
              x: ["-6%", "6%"],
              y: ["0%", "-2.5%"],
            }
      }
      transition={
        driftOff
          ? undefined
          : {
              x: { ...driftTransition, duration: DRIFT_X_DURATION },
              y: { ...driftTransition, duration: DRIFT_Y_DURATION },
            }
      }
      style={{
        willChange: driftOff ? undefined : "transform",
      }}
    >
      {children}
    </motion.div>
  );
}