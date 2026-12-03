"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { FloatingBadge } from "@/components/pages/homepage/about-floating-badge";
import {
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

const TRAIL_WORDS = 6;
/** ~1% pin runway after sticky — then word reveal */
const PIN_SCROLL_START = 0.01;
/** Copy finishes ~50% of section pin; CTA + stats use the rest before sticky exits. */
const PIN_SCROLL_END = 0.5;

const TRAIL_GRADIENT_CLASS =
  "bg-[linear-gradient(90deg,#222e48_0%,#013887_20%,#1687ff_42%,#4693e9_65%,#a5d8ff_85%,#dcf0ff_100%)] bg-clip-text [-webkit-background-clip:text] text-transparent [-webkit-text-fill-color:transparent]";

type WordSegmentKind =
  | "hidden"
  | "trail"
  | "revealed-primary"
  | "revealed-secondary";

function splitWordsKeepingTrailingSpaces(text: string): string[] {
  return text.match(/\S+\s*/g) ?? [];
}

function pinScrollProgress(section: HTMLElement): number {
  const rect = section.getBoundingClientRect();
  const runway = Math.max(1, section.offsetHeight - window.innerHeight);
  const raw =
    rect.top > 0 ? 0 : Math.min(1, Math.max(0, -rect.top / runway));

  if (raw <= PIN_SCROLL_START) return 0;
  if (raw >= PIN_SCROLL_END) return 1;
  return (raw - PIN_SCROLL_START) / (PIN_SCROLL_END - PIN_SCROLL_START);
}

function wordSegmentKind(
  wordIndex: number,
  revealFront: number,
  isSecondary: boolean,
): WordSegmentKind {
  const depth = revealFront - wordIndex;
  if (depth <= 0) return "hidden";
  if (depth > TRAIL_WORDS) {
    return isSecondary ? "revealed-secondary" : "revealed-primary";
  }
  return "trail";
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

  const { words, primaryWordCount, secondaryWordCount, fullPlainText } =
    useMemo(() => {
      const primaryWords = splitWordsKeepingTrailingSpaces(primary);
      const secondaryWords = splitWordsKeepingTrailingSpaces(secondary);
      const all = [...primaryWords, ...secondaryWords];
      return {
        words: all,
        primaryWordCount: primaryWords.length,
        secondaryWordCount: secondaryWords.length,
        fullPlainText: all.join("").trim(),
      };
    }, [primary, secondary]);

  const totalWords = Math.max(words.length, 1);
  const revealFrontRef = useRef(reduceMotion ? totalWords : 0);
  const rafIdRef = useRef<number | null>(null);
  const [revealFront, setRevealFront] = useState(() =>
    reduceMotion ? totalWords : 0,
  );

  const measureReveal = useCallback(() => {
    if (reduceMotion) {
      revealFrontRef.current = totalWords;
      setRevealFront(totalWords);
      return;
    }

    const section = sectionRef?.current;
    if (!section) return;

    const progress = pin ? pinScrollProgress(section) : 0;
    // Extra trail runway so the last words can leave gradient and lock to solid color
    const front = progress * (totalWords + TRAIL_WORDS);

    if (Math.abs(front - revealFrontRef.current) < 0.0005) return;
    revealFrontRef.current = front;
    setRevealFront(front);
  }, [pin, reduceMotion, sectionRef, totalWords]);

  useEffect(() => {
    const schedule = () => {
      if (rafIdRef.current !== null) return;
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = null;
        measureReveal();
      });
    };

    measureReveal();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [measureReveal]);

  const revealProgress = Math.min(1, revealFront / (totalWords + TRAIL_WORDS));
  const rightBadgeThreshold = primaryWordCount / totalWords;
  const leftBadgeThreshold =
    (primaryWordCount + secondaryWordCount * 0.5) / totalWords;

  const showRightBadge =
    reduceMotion || revealProgress >= rightBadgeThreshold - 0.03;
  const showLeftBadge =
    reduceMotion || revealProgress >= leftBadgeThreshold - 0.03;

  const wordSegments = useMemo(() => {
    const nodes: ReactNode[] = [];
    let index = 0;

    while (index < words.length) {
      const isSecondary = index >= primaryWordCount;
      const kind = wordSegmentKind(index, revealFront, isSecondary);
      let end = index;

      while (end + 1 < words.length) {
        const nextSecondary = end + 1 >= primaryWordCount;
        const nextKind = wordSegmentKind(end + 1, revealFront, nextSecondary);
        if (nextKind !== kind) break;
        end += 1;
      }

      const chunk = words.slice(index, end + 1).join("");
      const key = `${kind}-${index}-${end}`;

      if (kind === "trail") {
        nodes.push(
          <span key={key} className={TRAIL_GRADIENT_CLASS} aria-hidden="true">
            {chunk}
          </span>,
        );
      } else if (kind === "hidden") {
        nodes.push(
          <span key={key} className="opacity-0" aria-hidden="true">
            {chunk}
          </span>,
        );
      } else {
        nodes.push(
          <span key={key} className="text-[#222e48]">
            {chunk}
          </span>,
        );
      }

      index = end + 1;
    }

    return nodes;
  }, [primaryWordCount, revealFront, words]);

  return (
    <div ref={copyRef} className="relative w-full">
      <p
        aria-label={fullPlainText}
        className="relative z-[1] mx-auto w-full min-w-0 max-w-full whitespace-pre-wrap break-words text-center text-[clamp(20px,4vw,32px)] leading-[1.5] font-[590]"
      >
        {reduceMotion ? (
          <>
            <span className="text-[#222e48]">{primary}</span>
            <span className="text-[#222e48]/40">{secondary}</span>
          </>
        ) : (
          wordSegments
        )}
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