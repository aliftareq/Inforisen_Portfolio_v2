"use client";

import Image from "next/image";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

import { ServicesWhyChooseStickyStack } from "@/components/pages/services/services-why-choose-sticky-stack";
import type { ServicesWhyChooseItem } from "@/types/services/page";

const MEETING_IMAGE_HEIGHT_PX = 420;
const PIN_TOP_MAX_PX = 88;
const VIEWPORT_BOTTOM_MARGIN_PX = 16;
const IMAGE_PROGRESS_END = 0.85;
const SCROLL_DISTANCE_MULTIPLIER = 2.5;

type ScrollLayout = {
  cardsHeight: number;
  travel: number;
  pinTop: number;
  trackHeight: number;
};

function progressToImageY(progress: number, travel: number) {
  if (travel <= 0) return 0;
  const p = Math.min(1, Math.max(0, progress));
  const normalized = Math.min(1, p / IMAGE_PROGRESS_END);
  return normalized * travel;
}

function measureScrollLayout(cardsHeight: number): ScrollLayout {
  const travel = Math.max(0, cardsHeight - MEETING_IMAGE_HEIGHT_PX);
  const scrollDistance = travel * SCROLL_DISTANCE_MULTIPLIER;
  const pinTop = Math.min(
    PIN_TOP_MAX_PX,
    Math.max(0, window.innerHeight - cardsHeight - VIEWPORT_BOTTOM_MARGIN_PX),
  );
  const trackHeight = cardsHeight + scrollDistance;

  return { cardsHeight, travel, pinTop, trackHeight };
}

type ServicesWhyChooseDesktopRowProps = {
  meetingImageSrc: string;
  featureIconSrc: string;
  items: ServicesWhyChooseItem[];
};

export function ServicesWhyChooseDesktopRow({
  meetingImageSrc,
  featureIconSrc,
  items,
}: ServicesWhyChooseDesktopRowProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const [layout, setLayout] = useState<ScrollLayout>(() =>
    measureScrollLayout(0),
  );

  const travelMv = useMotionValue(0);

  const scrollOffset = useMemo(
    () =>
      [
        `start ${layout.pinTop}px`,
        `end ${layout.pinTop + layout.cardsHeight}px`,
      ] as const,
    [layout.pinTop, layout.cardsHeight],
  );

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: [...scrollOffset],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    mass: 0.5,
    restDelta: 0.001,
  });

  const imageY = useTransform(
    [scrollYProgress, smoothProgress, travelMv],
    ([raw, smoothed, travel]) => {
      const t = typeof travel === "number" ? travel : 0;
      const progress = reduceMotion
        ? (typeof raw === "number" ? raw : 0)
        : (typeof smoothed === "number" ? smoothed : 0);
      return progressToImageY(progress, t);
    },
  );

  useLayoutEffect(() => {
    const cards = cardsRef.current;
    if (!cards) return;

    const applyLayout = () => {
      const next = measureScrollLayout(cards.offsetHeight);
      travelMv.set(next.travel);
      setLayout(next);
    };

    applyLayout();

    const observer = new ResizeObserver(applyLayout);
    observer.observe(cards);
    window.addEventListener("resize", applyLayout);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", applyLayout);
    };
  }, [items, travelMv]);

  return (
    <div className="hidden lg:block">
      <div
        ref={trackRef}
        className="relative overflow-visible"
        style={{ height: layout.trackHeight > 0 ? layout.trackHeight : undefined }}
      >
        <div
          className="sticky overflow-visible"
          style={{ top: layout.pinTop }}
        >
          <div className="grid grid-cols-[minmax(0,722px)_minmax(0,1fr)] items-start gap-9 overflow-visible">
            <motion.div
              className="relative z-[1] h-[420px] w-full overflow-hidden rounded-2xl will-change-transform"
              style={{ y: imageY }}
            >
              <Image
                src={meetingImageSrc}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 722px"
              />
            </motion.div>

            <div ref={cardsRef} className="w-full shrink-0">
              <ServicesWhyChooseStickyStack
                items={items}
                featureIconSrc={featureIconSrc}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}