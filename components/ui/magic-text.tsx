"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useMemo, useRef, type FC } from "react";

import { cn } from "@/lib/utils";

export interface MagicTextProps {
  primary: string;
  secondary?: string;
  className?: string;
}

interface WordProps {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function splitWordsKeepingTrailingSpaces(text: string): string[] {
  return text.match(/\S+\s*/g) ?? [];
}

const Word: FC<WordProps> = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <motion.span className="text-black" style={{ opacity }}>
      {children}
    </motion.span>
  );
};

export const MagicText: FC<MagicTextProps> = ({
  primary,
  secondary = "",
  className,
}) => {
  const container = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.9", "start 0.25"],
  });

  const words = useMemo(() => {
    const primaryWords = splitWordsKeepingTrailingSpaces(primary);
    const secondaryWords = splitWordsKeepingTrailingSpaces(secondary);
    return [...primaryWords, ...secondaryWords];
  }, [primary, secondary]);

  const typography = cn(
    "text-center text-[clamp(1.5rem,3vw,34px)] leading-[1.3] font-[590] text-black",
    className,
  );

  if (reduceMotion) {
    return (
      <p className={typography}>
        {primary}
        {secondary}
      </p>
    );
  }

  return (
    <p ref={container} className={typography}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;

        return (
          <Word
            key={`${i}-${word}`}
            progress={scrollYProgress}
            range={[start, end]}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
};