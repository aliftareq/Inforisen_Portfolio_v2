"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/utils";

const PAUSE_SECONDS = 3;
const STAGGER_SECONDS = 0.09;
const ROLL_SECONDS = 0.72;

type ProjectsScrollHintLabelProps = {
  text: string;
  className?: string;
};

export function ProjectsScrollHintLabel({
  text,
  className,
}: ProjectsScrollHintLabelProps) {
  const reduceMotion = useReducedMotion();
  const chars = useMemo(() => [...text], [text]);
  const [cycle, setCycle] = useState(0);

  const rollSpanSeconds = (chars.length - 1) * STAGGER_SECONDS + ROLL_SECONDS;
  const cycleMs = (rollSpanSeconds + PAUSE_SECONDS) * 1000;

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setCycle((n) => n + 1);
    }, cycleMs);
    return () => window.clearInterval(id);
  }, [cycleMs, reduceMotion]);

  if (reduceMotion) {
    return (
      <p
        className={cn(
          "text-center text-sm leading-[1.35] font-headline text-[#ebecef] uppercase",
          className,
        )}
      >
        {text.toUpperCase()}
      </p>
    );
  }

  return (
    <p
      className={cn(
        "flex justify-center text-center text-sm leading-[1.35] font-headline text-[#ebecef] uppercase",
        className,
      )}
      style={{ perspective: "480px", transformStyle: "preserve-3d" }}
      aria-label={text}
    >
      {chars.map((char, index) => {
        const display = char === " " ? "\u00a0" : char.toUpperCase();
        const isSpace = char === " ";

        return (
          <motion.span
            key={`${cycle}-${index}`}
            className="inline-block will-change-transform [transform-style:preserve-3d]"
            initial={{ rotateX: 0 }}
            animate={isSpace ? { rotateX: 0 } : { rotateX: 360 }}
            transition={
              isSpace
                ? undefined
                : {
                    delay: index * STAGGER_SECONDS,
                    duration: ROLL_SECONDS,
                    ease: "linear",
                  }
            }
            style={{
              transformOrigin: "50% 100%",
              backfaceVisibility: "hidden",
            }}
            aria-hidden
          >
            {display}
          </motion.span>
        );
      })}
    </p>
  );
}