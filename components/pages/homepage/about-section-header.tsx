"use client";

import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";

import type { AboutData } from "@/types/home/about";
import { cn } from "@/lib/utils";

const CENTER_CLUSTER_GAP_PX = 24;

type CenterOffsets = {
  left: number;
  right: number;
};

const AboutSectionScrollRefContext =
  createContext<RefObject<HTMLElement | null> | null>(null);

type AboutSectionScrollProviderProps = {
  children: ReactNode;
  className?: string;
  "aria-labelledby"?: string;
};

export function AboutSectionScrollProvider({
  children,
  className,
  "aria-labelledby": ariaLabelledby,
}: AboutSectionScrollProviderProps) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <AboutSectionScrollRefContext.Provider value={sectionRef}>
      <section
        ref={sectionRef}
        className={className}
        aria-labelledby={ariaLabelledby}
      >
        {children}
      </section>
    </AboutSectionScrollRefContext.Provider>
  );
}

type AboutSectionHeaderProps = {
  header: AboutData["header"];
  sectionLineSrc: string;
  className?: string;
};

function progressToOffsets(progress: number, offsets: CenterOffsets) {
  const eased = 1 - Math.pow(1 - progress, 1.12);
  return {
    left: offsets.left * (1 - eased),
    right: offsets.right * (1 - eased),
  };
}

export function AboutSectionHeader({
  header,
  sectionLineSrc,
  className,
}: AboutSectionHeaderProps) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useContext(AboutSectionScrollRefContext);

  const rowRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLParagraphElement>(null);
  const offsetsRef = useRef<CenterOffsets>({ left: 0, right: 0 });
  const scrollProgressRef = useRef(0);

  const leftX = useMotionValue(0);
  const rightX = useMotionValue(0);

  const applyProgress = useCallback(
    (progress: number) => {
      if (reduceMotion) {
        leftX.set(0);
        rightX.set(0);
        return;
      }
      const { left, right } = progressToOffsets(progress, offsetsRef.current);
      leftX.set(left);
      rightX.set(right);
    },
    [leftX, rightX, reduceMotion],
  );

  const measureCenterOffsets = useCallback(() => {
    const row = rowRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    if (!row || !left || !right) return;

    const rowW = row.clientWidth;
    const restLeft = left.offsetLeft;
    const restRight = right.offsetLeft;
    const leftW = left.offsetWidth;
    const rightW = right.offsetWidth;

    if (rowW < 1 || leftW < 1 || rightW < 1) return;

    const clusterLeft =
      (rowW - leftW - rightW - CENTER_CLUSTER_GAP_PX) / 2;
    const clusterRight = clusterLeft + leftW + CENTER_CLUSTER_GAP_PX;

    offsetsRef.current = {
      left: clusterLeft - restLeft,
      right: clusterRight - restRight,
    };

    applyProgress(scrollProgressRef.current);
  }, [applyProgress]);

  const { scrollYProgress } = useScroll({
    target: sectionRef ?? undefined,
    offset: ["start end", "start 0.15"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    scrollProgressRef.current = progress;
    applyProgress(progress);
  });

  useLayoutEffect(() => {
    measureCenterOffsets();
    const row = rowRef.current;
    if (!row) return;

    const ro = new ResizeObserver(() => measureCenterOffsets());
    ro.observe(row);
    window.addEventListener("resize", measureCenterOffsets, { passive: true });
    document.fonts?.ready?.then(() => measureCenterOffsets());

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureCenterOffsets);
    };
  }, [measureCenterOffsets]);

  useEffect(() => {
    applyProgress(scrollYProgress.get());
  }, [applyProgress, scrollYProgress]);

  return (
    <div
      ref={rowRef}
      className={cn(
        "flex w-full min-w-0 flex-nowrap items-end justify-between gap-4 border-b border-dashed border-[#c1c4cc] pb-4",
        className,
      )}
    >
      <motion.div
        ref={leftRef}
        className="flex shrink-0 items-center gap-3 will-change-transform"
        style={{ x: leftX }}
      >
        <span className="flex h-[41px] w-0 items-center justify-center">
          <span className="relative block h-0 w-[41px] rotate-90">
            <Image
              src={sectionLineSrc}
              alt=""
              width={41}
              height={2}
              className="block size-full max-w-none"
            />
          </span>
        </span>
        <div className="flex flex-col items-start gap-1">
          <span className="text-sm leading-[1.35] font-[510] text-[#4f586d]">
            {header.index}
          </span>
          <span
            id="about-section-title"
            className="text-base leading-[1.35] font-[510] text-brand"
          >
            {header.title}
          </span>
        </div>
      </motion.div>

      <motion.p
        ref={rightRef}
        className="shrink-0 text-base leading-[1.35] font-[510] whitespace-nowrap text-black will-change-transform"
        style={{ x: rightX }}
      >
        {header.tag}
      </motion.p>
    </div>
  );
}