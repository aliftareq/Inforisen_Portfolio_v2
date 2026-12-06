"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

type ServicesHeroPillBubbleProps = {
  active: boolean;
  index: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Distance to fall from above final position (raindrop entrance). */
  fallDistancePx?: number;
  /** Use motion `x: -50%` for `left: 50%` anchored pills (avoids transform clash with `y`). */
  centerAnchorX?: boolean;
};

const STAGGER = 0.065;
const BASE_DELAY = 0.52;

function getFallDistancePx(fallDistancePx: number | undefined, index: number) {
  if (fallDistancePx != null) return fallDistancePx;
  return 220 + (index % 4) * 36;
}

/** Service tag: falls from above, lands with a soft spring pop. */
export function ServicesHeroPillBubble({
  active,
  index,
  children,
  className,
  style,
  fallDistancePx,
  centerAnchorX = false,
}: ServicesHeroPillBubbleProps) {
  const reduceMotion = useReducedMotion();
  const show = reduceMotion || active;
  const fallY = getFallDistancePx(fallDistancePx, index);

  const anchorX = centerAnchorX ? ("-50%" as const) : 0;

  const hidden = {
    opacity: 0,
    y: -fallY,
    scale: 0.96,
    x: anchorX,
  };

  const visible = {
    opacity: 1,
    y: 0,
    scale: 1,
    x: anchorX,
  };

  return (
    <motion.div
      className={className}
      style={{ ...style, transformOrigin: "center center" }}
      initial={reduceMotion ? false : hidden}
      animate={show ? visible : hidden}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              opacity: {
                duration: 0.5,
                delay: BASE_DELAY + index * STAGGER,
                ease: [0.25, 0.1, 0.25, 1],
              },
              y: {
                type: "spring",
                stiffness: 260,
                damping: 34,
                mass: 1.05,
                delay: BASE_DELAY + index * STAGGER,
              },
              scale: {
                type: "spring",
                stiffness: 360,
                damping: 30,
                mass: 0.9,
                delay: BASE_DELAY + index * STAGGER,
              },
              x: { duration: 0 },
            }
      }
    >
      {children}
    </motion.div>
  );
}