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

import type { SectionMetaHeader } from "@/types/shared/section-meta";
import { cn } from "@/lib/utils";

const CENTER_CLUSTER_GAP_PX = 24;
/** About sticky panel top padding (~pt-1.5rem); meta slide finishes as row reaches here */
const PIN_META_ROW_VIEWPORT_LINE = 0.04;
/** Non-pin sections: slide completes when section top meets viewport top */
const SECTION_META_SLIDE_END = "start start";

type CenterOffsets = {
  left: number;
  right: number;
};

export const SectionScrollRefContext =
  createContext<RefObject<HTMLElement | null> | null>(null);

const SectionScrollPinContext = createContext(false);

export function useSectionScrollRef() {
  return useContext(SectionScrollRefContext);
}

export function useSectionScrollPin() {
  return useContext(SectionScrollPinContext);
}

export function segmentScrollProgress(
  progress: number,
  start: number,
  end: number,
) {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  return (progress - start) / (end - start);
}

const DEFAULT_PIN_STICKY_CLASS =
  "sticky top-0 flex min-h-svh w-full flex-col justify-start bg-white pt-[max(1.5rem,env(safe-area-inset-top))] pb-16";

type SectionScrollProviderProps = {
  children: ReactNode;
  className?: string;
  "aria-labelledby"?: string;
  /** Extra scroll runway; inner panel stays sticky while scroll-driven UI plays out */
  pin?: boolean;
  pinHeightClass?: string;
  /** Sticky panel chrome when `pin` (default matches About) */
  pinStickyClassName?: string;
};

export function SectionScrollProvider({
  children,
  className,
  "aria-labelledby": ariaLabelledby,
  pin = false,
  pinHeightClass = "h-[220vh]",
  pinStickyClassName = DEFAULT_PIN_STICKY_CLASS,
}: SectionScrollProviderProps) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <SectionScrollRefContext.Provider value={sectionRef}>
      <SectionScrollPinContext.Provider value={pin}>
        <section
          ref={sectionRef}
          className={cn(pin && pinHeightClass, className)}
          aria-labelledby={ariaLabelledby}
        >
          {pin ? (
            <div className={cn(pinStickyClassName)}>{children}</div>
          ) : (
            children
          )}
        </section>
      </SectionScrollPinContext.Provider>
    </SectionScrollRefContext.Provider>
  );
}

export type SectionMetaRowProps = {
  header: SectionMetaHeader;
  sectionLineSrc: string;
  titleId: string;
  className?: string;
  borderClassName?: string;
  indexClassName?: string;
  titleClassName?: string;
  tagClassName?: string;
  /** Figma-static row (no scroll-driven slide) */
  staticMeta?: boolean;
};

function progressToOffsets(
  progress: number,
  offsets: CenterOffsets,
  gentle = false,
) {
  const ease = gentle ? 1.65 : 1.12;
  const eased = 1 - Math.pow(1 - progress, ease);
  return {
    left: offsets.left * (1 - eased),
    right: offsets.right * (1 - eased),
  };
}

function SectionMetaRowStatic({
  header,
  sectionLineSrc,
  titleId,
  className,
  borderClassName = "border-[#c1c4cc]",
  indexClassName = "text-[#4f586d]",
  titleClassName = "text-brand",
  tagClassName = "text-black",
}: SectionMetaRowProps) {
  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-nowrap items-end justify-between gap-4 border-b border-dashed pb-4",
        borderClassName,
        className,
      )}
    >
      <div className="flex shrink-0 items-center gap-3">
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
          <span
            className={cn(
              "text-sm leading-[1.35] font-headline",
              indexClassName,
            )}
          >
            {header.index}
          </span>
          <span
            id={titleId}
            className={cn(
              "text-base leading-[1.35] font-headline",
              titleClassName,
            )}
          >
            {header.title}
          </span>
        </div>
      </div>
      {header.tag ? (
        <p
          className={cn(
            "shrink-0 text-base leading-[1.35] font-headline whitespace-nowrap",
            tagClassName,
          )}
        >
          {header.tag}
        </p>
      ) : null}
    </div>
  );
}

export function SectionMetaRow({
  header,
  sectionLineSrc,
  titleId,
  className,
  borderClassName = "border-[#c1c4cc]",
  indexClassName = "text-[#4f586d]",
  titleClassName = "text-brand",
  tagClassName = "text-black",
  staticMeta = false,
}: SectionMetaRowProps) {
  if (staticMeta) {
    return (
      <SectionMetaRowStatic
        header={header}
        sectionLineSrc={sectionLineSrc}
        titleId={titleId}
        className={className}
        borderClassName={borderClassName}
        indexClassName={indexClassName}
        titleClassName={titleClassName}
        tagClassName={tagClassName}
      />
    );
  }

  const reduceMotion = useReducedMotion();
  const sectionRef = useContext(SectionScrollRefContext);
  const pin = useSectionScrollPin();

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
      const { left, right } = progressToOffsets(
        progress,
        offsetsRef.current,
        pin,
      );
      leftX.set(left);
      rightX.set(right);
    },
    [leftX, pin, rightX, reduceMotion],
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
    target: pin ? rowRef : (sectionRef ?? undefined),
    offset: pin
      ? ["start end", `start ${PIN_META_ROW_VIEWPORT_LINE}`]
      : ["start end", SECTION_META_SLIDE_END],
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
    scrollProgressRef.current = scrollYProgress.get();
    applyProgress(scrollYProgress.get());
  }, [applyProgress, scrollYProgress]);

  return (
    <div
      ref={rowRef}
      className={cn(
        "flex w-full min-w-0 flex-nowrap items-end justify-between gap-4 border-b border-dashed pb-4",
        borderClassName,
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
          <span
            className={cn(
              "text-sm leading-[1.35] font-headline",
              indexClassName,
            )}
          >
            {header.index}
          </span>
          <span
            id={titleId}
            className={cn(
              "text-base leading-[1.35] font-headline",
              titleClassName,
            )}
          >
            {header.title}
          </span>
        </div>
      </motion.div>

      <motion.p
        ref={rightRef}
        className={cn(
          "shrink-0 text-base leading-[1.35] font-headline whitespace-nowrap will-change-transform",
          tagClassName,
        )}
        style={{ x: rightX }}
      >
        {header.tag}
      </motion.p>
    </div>
  );
}