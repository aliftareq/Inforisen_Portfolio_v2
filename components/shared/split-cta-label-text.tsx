"use client";

import { TextRoll } from "@/components/ui/text-roll";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import { useSyncExternalStore } from "react";

function subscribeReducedMotion(onStoreChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export type SplitCtaLabelMotion = "roll" | "shift";

/** Keeps label centered in the split CTA tile during static + roll hover */
const labelCenterClass =
  "inline-flex h-full min-w-0 max-w-full items-center justify-center text-center";

type SplitCtaLabelTextProps = {
  label: string;
  rolling: boolean;
  rollKey: number;
  motion?: SplitCtaLabelMotion;
  className?: string;
};

/**
 * Split CTA label hover motion. Default `roll` (per-letter). Use `shift` only
 * inside transformed hero reveals where letter roll stacks visibly.
 */
export function SplitCtaLabelText({
  label,
  rolling,
  rollKey,
  motion: motionMode = "roll",
  className,
}: SplitCtaLabelTextProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const animateHover = rolling && !reducedMotion;

  if (!animateHover) {
    return (
      <span className={cn(labelCenterClass, className)}>{label}</span>
    );
  }

  if (motionMode === "shift") {
    return (
      <motion.span
        key={rollKey}
        className={cn(labelCenterClass, className)}
        initial={false}
        animate={{ y: -1, opacity: 1 }}
        transition={{ duration: 0.22, ease: [0.33, 1, 0.68, 1] }}
      >
        {label}
      </motion.span>
    );
  }

  return (
    <TextRoll
      key={rollKey}
      className={cn(labelCenterClass, className)}
      duration={0.26}
      getEnterDelay={(i) => i * 0.02}
      getExitDelay={(i) => i * 0.02 + 0.05}
      transition={{ ease: [0.33, 1, 0.68, 1] }}
    >
      {label}
    </TextRoll>
  );
}