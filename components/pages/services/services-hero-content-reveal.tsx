"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const easeOut = [0.22, 1, 0.36, 1] as const;

type ServicesHeroContentRevealProps = {
  active: boolean;
  children: ReactNode;
  className?: string;
  /** Stagger after sky reveal begins */
  delay?: number;
};

/** Center copy + CTA — rise reveal when the hero enters view (no blur: breaks clip-path CTAs) */
export function ServicesHeroContentReveal({
  active,
  children,
  className,
  delay = 0.32,
}: ServicesHeroContentRevealProps) {
  const reduceMotion = useReducedMotion();
  const show = reduceMotion || active;

  return (
    <motion.div
      className={cn(className)}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 52,
              scale: 0.98,
            }
      }
      animate={
        show
          ? {
              opacity: 1,
              y: 0,
              scale: 1,
            }
          : {
              opacity: 0,
              y: 52,
              scale: 0.98,
            }
      }
      transition={{
        duration: 1.05,
        delay: reduceMotion ? 0 : delay,
        ease: easeOut,
      }}
    >
      {children}
    </motion.div>
  );
}