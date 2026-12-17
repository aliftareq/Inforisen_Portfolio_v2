"use client";

import Image from "next/image";
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

import { ServicesWhyChooseStickyStack } from "@/components/pages/services/services-why-choose-sticky-stack";
import {
  SERVICES_SHOWCASE_STICKY_TOP,
  SERVICES_SHOWCASE_STICKY_TOP_PX,
} from "@/lib/stacking-cards/constants";
import type { ServicesWhyChooseItem } from "@/types/services/page";

const PIN_TOP_PX = SERVICES_SHOWCASE_STICKY_TOP_PX;
const STAGE_VIEWPORT_BOTTOM_PX = 24;
const MEETING_IMAGE_HEIGHT_PX = 420;
const IMAGE_PROGRESS_DENOM = 0.9;
const SCROLL_DISTANCE_MULTIPLIER = 2.5;
const MIN_STAGE_HEIGHT_PX = MEETING_IMAGE_HEIGHT_PX;
const LAYOUT_MEASURE_EPSILON_PX = 2;
const SCROLL_IDLE_MS = 120;

type ScrollStageConfig = {
  cardsHeight: number;
  stageHeight: number;
  imageTravel: number;
  cardsShift: number;
  scrollDistance: number;
  trackHeight: number;
};

type AppliedLayoutSnapshot = ScrollStageConfig & {
  trackStart: number;
};

function roundToDevicePixel(y: number) {
  const dpr =
    typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
  return Math.round(y * dpr) / dpr;
}

function translateYFromProgress(progressValue: number, distance: number) {
  return roundToDevicePixel(progressValue * distance);
}

function measureScrollStageConfig(
  cardsHeight: number,
  viewportHeight: number,
): ScrollStageConfig | null {
  const stageHeight = Math.min(
    cardsHeight,
    viewportHeight - PIN_TOP_PX - STAGE_VIEWPORT_BOTTOM_PX,
  );

  if (stageHeight < MIN_STAGE_HEIGHT_PX) {
    return null;
  }

  const imageTravel = stageHeight - MEETING_IMAGE_HEIGHT_PX;
  const cardsShift = cardsHeight - stageHeight;
  const scrollDistance =
    Math.max(0, cardsHeight - MEETING_IMAGE_HEIGHT_PX) *
    SCROLL_DISTANCE_MULTIPLIER;
  const trackHeight = stageHeight + scrollDistance;

  return {
    cardsHeight,
    stageHeight,
    imageTravel,
    cardsShift,
    scrollDistance,
    trackHeight,
  };
}

function layoutSnapshotNeedsUpdate(
  current: AppliedLayoutSnapshot | null,
  next: AppliedLayoutSnapshot,
) {
  if (!current) return true;
  return (
    Math.abs(current.trackStart - next.trackStart) >
      LAYOUT_MEASURE_EPSILON_PX ||
    Math.abs(current.scrollDistance - next.scrollDistance) >
      LAYOUT_MEASURE_EPSILON_PX ||
    Math.abs(current.imageTravel - next.imageTravel) >
      LAYOUT_MEASURE_EPSILON_PX ||
    Math.abs(current.cardsShift - next.cardsShift) >
      LAYOUT_MEASURE_EPSILON_PX ||
    Math.abs(current.trackHeight - next.trackHeight) >
      LAYOUT_MEASURE_EPSILON_PX ||
    Math.abs(current.stageHeight - next.stageHeight) >
      LAYOUT_MEASURE_EPSILON_PX ||
    Math.abs(current.cardsHeight - next.cardsHeight) > LAYOUT_MEASURE_EPSILON_PX
  );
}

type ServicesWhyChooseDesktopRowProps = {
  meetingImageSrc: string;
  featureIconSrc: string;
  items: ServicesWhyChooseItem[];
};

function WhyChooseDesktopRowStatic({
  meetingImageSrc,
  featureIconSrc,
  items,
  cardsMeasureRef,
}: ServicesWhyChooseDesktopRowProps & {
  cardsMeasureRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,722px)_minmax(0,1fr)] items-stretch gap-9">
      <div className="relative w-full self-stretch">
        <div
          className="relative sticky z-[1] h-[420px] w-full overflow-hidden rounded-2xl"
          style={{ top: SERVICES_SHOWCASE_STICKY_TOP }}
        >
          <Image
            src={meetingImageSrc}
            alt=""
            fill
            loading="eager"
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 722px"
          />
        </div>
      </div>

      <div ref={cardsMeasureRef} className="w-full shrink-0">
        <ServicesWhyChooseStickyStack
          items={items}
          featureIconSrc={featureIconSrc}
        />
      </div>
    </div>
  );
}

function WhyChooseDesktopRowScroll({
  meetingImageSrc,
  featureIconSrc,
  items,
  initialConfig,
  onStageInvalid,
}: ServicesWhyChooseDesktopRowProps & {
  initialConfig: ScrollStageConfig;
  onStageInvalid: () => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const trackStartMv = useMotionValue(0);
  const scrollDistanceMv = useMotionValue(initialConfig.scrollDistance);
  const imageTravelMv = useMotionValue(initialConfig.imageTravel);
  const cardsShiftMv = useMotionValue(initialConfig.cardsShift);

  const { scrollY } = useScroll();

  const progress = useTransform(
    [scrollY, trackStartMv, scrollDistanceMv],
    ([y, trackStart, scrollDistance]) => {
      const scroll = typeof y === "number" ? y : 0;
      const start = typeof trackStart === "number" ? trackStart : 0;
      const distance = typeof scrollDistance === "number" ? scrollDistance : 0;
      const denom = distance * IMAGE_PROGRESS_DENOM;
      if (denom <= 0) return 0;
      return Math.min(1, Math.max(0, (scroll - start) / denom));
    },
  );

  const smooth = useSpring(progress, {
    stiffness: 300,
    damping: 40,
    mass: 0.2,
    restDelta: 0.0001,
  });

  const imageY = useTransform([smooth, imageTravelMv], ([p, travel]) => {
    const t = typeof travel === "number" ? travel : 0;
    const progressValue = typeof p === "number" ? p : 0;
    return translateYFromProgress(progressValue, t);
  });

  const cardsY = useTransform([smooth, cardsShiftMv], ([p, shift]) => {
    const s = typeof shift === "number" ? shift : 0;
    const progressValue = typeof p === "number" ? p : 0;
    return translateYFromProgress(progressValue, -s);
  });

  useLayoutEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const cards = cardsRef.current;
    if (!track || !stage || !cards) return;

    const isScrollingRef = { current: false };
    const pendingLayoutRef = { current: false };
    const appliedLayoutRef = { current: null as AppliedLayoutSnapshot | null };
    const viewportRef = {
      current: {
        width: window.innerWidth,
        height: window.innerHeight,
      },
    };

    let scrollIdleTimer: ReturnType<typeof setTimeout> | undefined;

    const measureSnapshot = (): AppliedLayoutSnapshot | null => {
      const cardsHeight = cards.offsetHeight;
      const next = measureScrollStageConfig(cardsHeight, window.innerHeight);
      if (!next) return null;

      const trackTopDocument =
        track.getBoundingClientRect().top + window.scrollY;
      const trackStart = trackTopDocument - PIN_TOP_PX;

      return { ...next, trackStart };
    };

    const commitLayout = (snapshot: AppliedLayoutSnapshot) => {
      trackStartMv.set(snapshot.trackStart);
      scrollDistanceMv.set(snapshot.scrollDistance);
      imageTravelMv.set(snapshot.imageTravel);
      cardsShiftMv.set(snapshot.cardsShift);

      track.style.height = `${snapshot.trackHeight}px`;
      stage.style.height = `${snapshot.stageHeight}px`;
      appliedLayoutRef.current = snapshot;
    };

    const applyLayout = () => {
      const snapshot = measureSnapshot();
      if (!snapshot) {
        onStageInvalid();
        return;
      }
      commitLayout(snapshot);
    };

    const queueLayoutUpdate = (snapshot: AppliedLayoutSnapshot) => {
      if (!layoutSnapshotNeedsUpdate(appliedLayoutRef.current, snapshot)) {
        return;
      }

      if (isScrollingRef.current) {
        pendingLayoutRef.current = true;
        return;
      }

      commitLayout(snapshot);
    };

    const evaluateLayout = () => {
      const snapshot = measureSnapshot();
      if (!snapshot) {
        if (!isScrollingRef.current) {
          onStageInvalid();
        } else {
          pendingLayoutRef.current = true;
        }
        return;
      }
      queueLayoutUpdate(snapshot);
    };

    const flushPendingLayout = () => {
      isScrollingRef.current = false;
      if (!pendingLayoutRef.current) {
        evaluateLayout();
        return;
      }
      pendingLayoutRef.current = false;
      applyLayout();
    };

    const onWindowScroll = () => {
      isScrollingRef.current = true;
      if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
      scrollIdleTimer = setTimeout(flushPendingLayout, SCROLL_IDLE_MS);
    };

    const onWindowResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const widthChanged = width !== viewportRef.current.width;
      const heightChanged =
        Math.abs(height - viewportRef.current.height) > 1;

      if (!widthChanged && !heightChanged) return;

      viewportRef.current = { width, height };
      evaluateLayout();
    };

    applyLayout();

    const cardsObserver = new ResizeObserver(() => {
      evaluateLayout();
    });
    cardsObserver.observe(cards);

    window.addEventListener("scroll", onWindowScroll, { passive: true });
    window.addEventListener("scrollend", flushPendingLayout);
    window.addEventListener("resize", onWindowResize);

    return () => {
      if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
      cardsObserver.disconnect();
      window.removeEventListener("scroll", onWindowScroll);
      window.removeEventListener("scrollend", flushPendingLayout);
      window.removeEventListener("resize", onWindowResize);
    };
  }, [
    items,
    cardsShiftMv,
    imageTravelMv,
    onStageInvalid,
    scrollDistanceMv,
    trackStartMv,
  ]);

  return (
    <div
      ref={trackRef}
      className="relative"
      style={{ height: initialConfig.trackHeight }}
    >
      <div
        ref={stageRef}
        className="sticky"
        style={{ top: PIN_TOP_PX, height: initialConfig.stageHeight }}
      >
        <div className="grid grid-cols-[minmax(0,722px)_minmax(0,1fr)] items-start gap-9">
          <motion.div
            className="relative z-[1] h-[420px] w-full overflow-hidden rounded-2xl [will-change:transform]"
            style={{ y: imageY }}
          >
            <Image
              src={meetingImageSrc}
              alt=""
              fill
              loading="eager"
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 722px"
            />
          </motion.div>

          <motion.div
            ref={cardsRef}
            className="w-full shrink-0 [will-change:transform]"
            style={{ y: cardsY }}
          >
            <ServicesWhyChooseStickyStack
              items={items}
              featureIconSrc={featureIconSrc}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function ServicesWhyChooseDesktopRow({
  meetingImageSrc,
  featureIconSrc,
  items,
}: ServicesWhyChooseDesktopRowProps) {
  const reduceMotion = useReducedMotion();
  const cardsMeasureRef = useRef<HTMLDivElement>(null);
  const [scrollConfig, setScrollConfig] = useState<ScrollStageConfig | null>(
    null,
  );
  const [layoutReady, setLayoutReady] = useState(false);

  const handleStageInvalid = useCallback(() => {
    setScrollConfig(null);
  }, []);

  useLayoutEffect(() => {
    const cards = cardsMeasureRef.current;
    if (!cards) return;

    const applyLayout = () => {
      const cardsHeight = cards.offsetHeight;
      const next = measureScrollStageConfig(cardsHeight, window.innerHeight);

      if (!next || reduceMotion) {
        setScrollConfig(null);
      } else {
        setScrollConfig(next);
      }
      setLayoutReady(true);
    };

    applyLayout();

    const observer = new ResizeObserver(applyLayout);
    observer.observe(cards);
    window.addEventListener("resize", applyLayout);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", applyLayout);
    };
  }, [items, reduceMotion, scrollConfig]);

  if (!layoutReady) {
    return (
      <div className="hidden lg:block" aria-hidden>
        <WhyChooseDesktopRowStatic
          meetingImageSrc={meetingImageSrc}
          featureIconSrc={featureIconSrc}
          items={items}
          cardsMeasureRef={cardsMeasureRef}
        />
      </div>
    );
  }

  return (
    <div className="hidden lg:block">
      {scrollConfig ? (
        <WhyChooseDesktopRowScroll
          meetingImageSrc={meetingImageSrc}
          featureIconSrc={featureIconSrc}
          items={items}
          initialConfig={scrollConfig}
          onStageInvalid={handleStageInvalid}
        />
      ) : (
        <WhyChooseDesktopRowStatic
          meetingImageSrc={meetingImageSrc}
          featureIconSrc={featureIconSrc}
          items={items}
          cardsMeasureRef={cardsMeasureRef}
        />
      )}
    </div>
  );
}