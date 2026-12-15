"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { ServicesWhyChooseStickyStack } from "@/components/pages/services/services-why-choose-sticky-stack";
import { WHY_CHOOSE_STICKY_TOP } from "@/lib/stacking-cards/constants";
import type { ServicesWhyChooseItem } from "@/types/services/page";

const MEETING_IMAGE_HEIGHT_PX = 420;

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
  const leftColRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const maxYOffset = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 200px", "end end"],
  });

  const imageY = useTransform([scrollYProgress, maxYOffset], ([progress, max]) => {
    const travel = typeof max === "number" ? max : 0;
    if (travel <= 0) return 0;
    const clamped = Math.min(1, Math.max(0, progress as number));
    return clamped * travel;
  });

  useLayoutEffect(() => {
    const cards = cardsRef.current;
    if (!cards) return;

    const applyRunway = () => {
      const grid = trackRef.current;
      const leftCol = leftColRef.current;
      if (!grid) return;

      const cardsGap = Math.max(0, cards.offsetHeight - MEETING_IMAGE_HEIGHT_PX);
      const gridRunwayPx =
        cardsGap > 0
          ? cardsGap * 2 + MEETING_IMAGE_HEIGHT_PX
          : MEETING_IMAGE_HEIGHT_PX;

      const travel = Math.max(0, gridRunwayPx - MEETING_IMAGE_HEIGHT_PX);
      maxYOffset.set(travel);
      grid.style.minHeight = `${gridRunwayPx}px`;
      if (leftCol) {
        leftCol.style.height = `${gridRunwayPx}px`;
      }
    };

    applyRunway();

    const observer = new ResizeObserver(applyRunway);
    observer.observe(cards);
    window.addEventListener("resize", applyRunway);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", applyRunway);
    };
  }, [items, maxYOffset]);

  return (
    <div className="hidden lg:block">
      <div
        ref={trackRef}
        className="grid grid-cols-[minmax(0,722px)_minmax(0,1fr)] items-start gap-9 overflow-visible"
      >
        <div ref={leftColRef} className="relative w-full overflow-hidden">
          <motion.div
            className="relative z-[1] h-[420px] w-full overflow-hidden rounded-2xl will-change-transform"
            style={{ y: reduceMotion ? 0 : imageY }}
          >
            <Image
              src={meetingImageSrc}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 722px"
            />
          </motion.div>
        </div>

        <div
          ref={cardsRef}
          className="sticky w-full shrink-0 self-start"
          style={{ top: WHY_CHOOSE_STICKY_TOP }}
        >
          <ServicesWhyChooseStickyStack
            items={items}
            featureIconSrc={featureIconSrc}
          />
        </div>
      </div>
    </div>
  );
}