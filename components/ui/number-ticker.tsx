"use client";

import {
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type NumberTickerProps = {
  value: number;
  direction?: "up" | "down";
  className?: string;
  suffix?: string;
  delay?: number;
  decimalPlaces?: number;
};

function formatTickerValue(latest: number, decimalPlaces: number) {
  return Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(Number(latest.toFixed(decimalPlaces)));
}

export function NumberTicker({
  value,
  direction = "up",
  delay = 0,
  className,
  suffix = "",
  decimalPlaces = 0,
}: NumberTickerProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const digitRef = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const motionValue = useMotionValue(direction === "down" ? value : 0);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  });
  const isInView = useInView(rootRef, { once: true, margin: "-10% 0px" });

  useEffect(() => {
    if (reduceMotion) return;
    if (!isInView) return;

    const id = window.setTimeout(() => {
      motionValue.set(direction === "down" ? 0 : value);
    }, delay * 1000);

    return () => window.clearTimeout(id);
  }, [motionValue, isInView, delay, value, direction, reduceMotion]);

  useEffect(() => {
    if (!digitRef.current || reduceMotion) return;
    digitRef.current.textContent = formatTickerValue(0, decimalPlaces);
  }, [decimalPlaces, reduceMotion]);

  useMotionValueEvent(springValue, "change", (latest) => {
    if (digitRef.current) {
      digitRef.current.textContent = formatTickerValue(latest, decimalPlaces);
    }
  });

  const staticText = formatTickerValue(
    direction === "down" ? 0 : value,
    decimalPlaces,
  );

  if (reduceMotion) {
    return (
      <span
        className={cn(
          "inline-block font-sans font-headline tabular-nums tracking-wider text-black",
          className,
        )}
      >
        {staticText}
        {suffix}
      </span>
    );
  }

  return (
    <span
      ref={rootRef}
      className={cn(
        "inline-block font-sans font-headline tabular-nums tracking-wider text-black",
        className,
      )}
    >
      <span ref={digitRef} />
      {suffix}
    </span>
  );
}