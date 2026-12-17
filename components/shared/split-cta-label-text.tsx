"use client";

import { TextRoll } from "@/components/ui/text-roll";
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

type SplitCtaLabelTextProps = {
  label: string;
  rolling: boolean;
  rollKey: number;
  className?: string;
};

export function SplitCtaLabelText({
  label,
  rolling,
  rollKey,
  className,
}: SplitCtaLabelTextProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const showRoll = rolling && !reducedMotion;

  if (!showRoll) {
    return <span className={cn(className)}>{label}</span>;
  }

  return (
    <TextRoll
      key={rollKey}
      className={className}
      duration={0.26}
      getEnterDelay={(i) => i * 0.02}
      getExitDelay={(i) => i * 0.02 + 0.05}
      transition={{ ease: [0.33, 1, 0.68, 1] }}
    >
      {label}
    </TextRoll>
  );
}