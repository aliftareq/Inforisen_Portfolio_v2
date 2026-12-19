"use client";

import {
  motion,
  type Target,
  type TargetAndTransition,
  type Transition,
  type VariantLabels,
} from "motion/react";

import { cn } from "@/lib/utils";

export type TextRollProps = {
  children: string;
  duration?: number;
  getEnterDelay?: (index: number) => number;
  getExitDelay?: (index: number) => number;
  className?: string;
  transition?: Transition;
  variants?: {
    enter: {
      initial: Target | VariantLabels | boolean;
      animate: TargetAndTransition | VariantLabels;
    };
    exit: {
      initial: Target | VariantLabels | boolean;
      animate: TargetAndTransition | VariantLabels;
    };
  };
  onAnimationComplete?: () => void;
};

/** 2D slot roll — works inside transformed ancestors (e.g. hero scale) */
const defaultVariants = {
  enter: {
    initial: { y: "100%" },
    animate: { y: "0%" },
  },
  exit: {
    initial: { y: "0%" },
    animate: { y: "-100%" },
  },
} as const;

export function TextRoll({
  children,
  duration = 0.5,
  getEnterDelay = (i) => i * 0.1,
  getExitDelay = (i) => i * 0.1 + 0.2,
  className,
  transition = { ease: "easeIn" },
  variants,
  onAnimationComplete,
}: TextRollProps) {
  const letters = children.split("");

  return (
    <span className={cn("inline-flex items-center justify-center", className)}>
      {letters.map((letter, i) => (
        <span
          aria-hidden="true"
          className="relative inline-block overflow-hidden align-middle leading-none"
          key={i}
          style={{ height: "1em" }}
        >
          <span className="invisible block whitespace-pre">
            {letter === " " ? "\u00a0" : letter}
          </span>
          <motion.span
            animate={variants?.enter?.animate ?? defaultVariants.enter.animate}
            className="absolute inset-x-0 bottom-0 block whitespace-pre text-center"
            initial={variants?.enter?.initial ?? defaultVariants.enter.initial}
            transition={{ ...transition, delay: getEnterDelay(i), duration }}
          >
            {letter === " " ? "\u00a0" : letter}
          </motion.span>
          <motion.span
            animate={variants?.exit?.animate ?? defaultVariants.exit.animate}
            className="absolute inset-x-0 bottom-0 block whitespace-pre text-center"
            initial={variants?.exit?.initial ?? defaultVariants.exit.initial}
            onAnimationComplete={
              letters.length === i + 1 ? onAnimationComplete : undefined
            }
            transition={{ ...transition, delay: getExitDelay(i), duration }}
          >
            {letter === " " ? "\u00a0" : letter}
          </motion.span>
        </span>
      ))}
      <span className="sr-only">{children}</span>
    </span>
  );
}

export default TextRoll;