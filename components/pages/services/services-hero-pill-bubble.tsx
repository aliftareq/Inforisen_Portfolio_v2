"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

type ServicesHeroPillBubbleProps = {
  active: boolean;
  index: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

const STAGGER = 0.055;
const BASE_DELAY = 0.58;

/** Service tag pop-in with spring overshoot */
export function ServicesHeroPillBubble({
  active,
  index,
  children,
  className,
  style,
}: ServicesHeroPillBubbleProps) {
  const reduceMotion = useReducedMotion();
  const show = reduceMotion || active;

  return (
    <motion.div
      className={className}
      style={{ ...style, transformOrigin: "center center" }}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.35 }}
      animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.35 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              type: "spring",
              stiffness: 420,
              damping: 22,
              mass: 0.75,
              delay: BASE_DELAY + index * STAGGER,
            }
      }
    >
      {children}
    </motion.div>
  );
}