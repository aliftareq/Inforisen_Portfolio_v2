"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

import { FloatingBadge } from "@/components/pages/homepage/about-floating-badge";
import {
  segmentScrollProgress,
  useSectionScrollPin,
  useSectionScrollRef,
} from "@/components/shared/section-scroll-meta";
import type { AboutFloatingBadge } from "@/types/home/about";
import { cn } from "@/lib/utils";

type AboutDescriptionRevealProps = {
  primary: string;
  secondary: string;
  leftBadge: AboutFloatingBadge;
  rightBadge: AboutFloatingBadge;
};

function wordVisualState(wordProgress: number, isSecondary: boolean) {
  if (wordProgress >= 1) {
    return { kind: "revealed" as const };
  }
  if (wordProgress <= 0.02) {
    return { kind: "idle" as const, isSecondary };
  }
  return { kind: "revealing" as const };
}

export function AboutDescriptionReveal({
  primary,
  secondary,
  leftBadge,
  rightBadge,
}: AboutDescriptionRevealProps) {
  const reduceMotion = useReducedMotion();
  const copyRef = useRef<HTMLDivElement>(null);
  const sectionRef = useSectionScrollRef();
  const pin = useSectionScrollPin();

  const { words, primaryWordCount, secondaryWordCount } = useMemo(() => {
    const primaryWords = primary.trim().split(/\s+/).filter(Boolean);
    const secondaryWords = secondary.trim().split(/\s+/).filter(Boolean);
    return {
      words: [...primaryWords, ...secondaryWords],
      primaryWordCount: primaryWords.length,
      secondaryWordCount: secondaryWords.length,
    };
  }, [primary, secondary]);

  const totalWords = Math.max(words.length, 1);

  const { scrollYProgress } = useScroll({
    target: pin ? (sectionRef ?? undefined) : copyRef,
    offset: pin
      ? ["start start", "end start"]
      : ["start 0.92", "start 0.35"],
  });

  const [revealProgress, setRevealProgress] = useState(
    () => (reduceMotion ? 1 : 0),
  );

  const mapScrollToReveal = (value: number) => {
    if (pin) {
      return segmentScrollProgress(value, 0.14, 0.58);
    }
    return value;
  };

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setRevealProgress(reduceMotion ? 1 : mapScrollToReveal(value));
  });

  useEffect(() => {
    setRevealProgress(
      reduceMotion ? 1 : mapScrollToReveal(scrollYProgress.get()),
    );
  }, [pin, reduceMotion, scrollYProgress]);

  const revealedFloat = revealProgress * totalWords;
  const rightBadgeThreshold = primaryWordCount / totalWords;
  const leftBadgeThreshold =
    (primaryWordCount + secondaryWordCount * 0.5) / totalWords;

  const showRightBadge =
    reduceMotion || revealProgress >= rightBadgeThreshold - 0.03;
  const showLeftBadge =
    reduceMotion || revealProgress >= leftBadgeThreshold - 0.03;

  return (
    <div ref={copyRef} className="relative w-full">
      <p className="relative z-[1] mx-auto w-full min-w-0 max-w-full [word-break:break-word] text-center text-xl leading-[1.5] font-[590] text-[#222e48] sm:text-2xl lg:text-[32px]">
        {words.map((word, index) => {
          const wordProgress = Math.min(
            1,
            Math.max(0, revealedFloat - index),
          );
          const isSecondary = index >= primaryWordCount;
          const visual = wordVisualState(wordProgress, isSecondary);

          return (
            <span key={`${word}-${index}`} className="inline">
              <span
                className={cn(
                  visual.kind === "revealing" &&
                    "bg-gradient-to-r from-[#222e48] via-[#7b4dad] to-[#c9b8dc] bg-clip-text text-transparent",
                  (visual.kind === "idle" || visual.kind === "revealed") &&
                    (isSecondary
                      ? "text-[#222e48]/40"
                      : "text-[#222e48]"),
                )}
              >
                {word}
              </span>
              {index < words.length - 1 ? "\u00a0" : null}
            </span>
          );
        })}
      </p>

      <motion.div
        className="absolute top-[-30px] left-[min(772px,72%)] z-[2] hidden lg:block"
        initial={false}
        animate={{
          opacity: showRightBadge ? 1 : 0,
          scale: showRightBadge ? 1 : 0.9,
          y: showRightBadge ? 0 : 10,
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{
          pointerEvents: showRightBadge ? "auto" : "none",
          rotate: `${rightBadge.rotationDeg}deg`,
        }}
      >
        <FloatingBadge badge={rightBadge} applyRotation={false} />
      </motion.div>

      <motion.div
        className="absolute top-[79px] -left-9 z-[2] hidden lg:block"
        initial={false}
        animate={{
          opacity: showLeftBadge ? 1 : 0,
          scale: showLeftBadge ? 1 : 0.9,
          y: showLeftBadge ? 0 : 10,
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{
          pointerEvents: showLeftBadge ? "auto" : "none",
          rotate: `${leftBadge.rotationDeg}deg`,
        }}
      >
        <FloatingBadge badge={leftBadge} applyRotation={false} />
      </motion.div>
    </div>
  );
}