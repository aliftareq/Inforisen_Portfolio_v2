"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";

import {
  scalePillTopPx,
  servicesHeroPillTopOffset,
  SERVICES_HERO_HEIGHT_PX,
} from "@/lib/services/hero-pill-layout";
import { cn } from "@/lib/utils";
import type { ServicesHeroPill } from "@/types/services/page";

const LAYOUT_HEIGHT_PX = 920;
const BOX_SCALE = SERVICES_HERO_HEIGHT_PX / LAYOUT_HEIGHT_PX;
const DESIGN_STAGE_WIDTH = 1920;

const ENTRANCE_TRANSITION = {
  duration: 2,
  times: [0, 0.56, 0.66, 1],
  ease: [
    "easeIn",
    "easeOut",
    "easeOut",
    [0.22, 1.12, 0.36, 1] as [number, number, number, number],
  ],
};

type PillEntranceSeed = {
  delay: number;
  startX: number;
  startY: number;
  startRotate: number;
  landX: number;
  landY: number;
  landRotate: number;
  bounceY: number;
};

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function createEntranceSeed(): PillEntranceSeed {
  const landY = rand(24, 130);
  const landX = rand(-160, 160);
  return {
    delay: Math.random() * 0.35,
    startX: rand(-350, 350),
    startY: rand(-480, -140),
    startRotate: rand(-90, 90),
    landX,
    landY,
    landRotate: rand(-42, 42),
    bounceY: rand(10, 24),
  };
}

function useStageScale(stageRef: RefObject<HTMLElement | null>) {
  const scaleRef = useRef(1);

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      scaleRef.current =
        rect.width > 0 ? rect.width / DESIGN_STAGE_WIDTH : 1;
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [stageRef]);

  return scaleRef;
}

type ServicesHeroPillsLayerProps = {
  pills: ServicesHeroPill[];
  active: boolean;
  stageRef: RefObject<HTMLElement | null>;
};

export function ServicesHeroPillsLayer({
  pills,
  active,
  stageRef,
}: ServicesHeroPillsLayerProps) {
  const reduceMotion = useReducedMotion();
  const topOffset = useMemo(() => servicesHeroPillTopOffset(pills), [pills]);
  const [seeds, setSeeds] = useState<PillEntranceSeed[] | null>(null);

  useEffect(() => {
    setSeeds(pills.map(() => createEntranceSeed()));
  }, [pills]);

  const entranceActive = active && seeds != null && !reduceMotion;
  const stageScaleRef = useStageScale(stageRef);

  return (
    <div className="relative hidden size-full lg:block">
      {pills.map((pill, index) => (
        <ServicesHeroMotionPill
          key={pill.label}
          pill={pill}
          topOffset={topOffset}
          index={index}
          seed={seeds?.[index]}
          entranceActive={entranceActive}
          stageScaleRef={stageScaleRef}
        />
      ))}
    </div>
  );
}

type ServicesHeroMotionPillProps = {
  pill: ServicesHeroPill;
  topOffset: number;
  index: number;
  seed?: PillEntranceSeed;
  entranceActive: boolean;
  stageScaleRef: RefObject<number>;
};

function ServicesHeroMotionPill({
  pill,
  topOffset,
  index,
  seed,
  entranceActive,
  stageScaleRef,
}: ServicesHeroMotionPillProps) {
  const rotationDeg = pill.rotationDeg ?? 0;
  const rotated = rotationDeg !== 0;
  const boxWidth =
    pill.boxWidthPx != null ? pill.boxWidthPx * BOX_SCALE : undefined;
  const boxHeight =
    pill.boxHeightPx != null ? pill.boxHeightPx * BOX_SCALE : undefined;

  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const offsetRotate = useMotionValue(0);

  useEffect(() => {
    if (!entranceActive || !seed) {
      offsetX.jump(0);
      offsetY.jump(0);
      offsetRotate.jump(0);
      return;
    }

    const transition = { ...ENTRANCE_TRANSITION, delay: seed.delay };
    const animateOffset = animate as (
      value: typeof offsetX,
      keyframes: number[],
      options: typeof transition,
    ) => { stop: () => void };
    const ax = animateOffset(
      offsetX,
      [seed.startX, seed.landX, seed.landX, 0],
      transition,
    );
    const ay = animateOffset(
      offsetY,
      [seed.startY, seed.landY, seed.landY - seed.bounceY, 0],
      transition,
    );
    const ar = animateOffset(
      offsetRotate,
      [seed.startRotate, seed.landRotate, seed.landRotate, 0],
      transition,
    );

    return () => {
      ax.stop();
      ay.stop();
      ar.stop();
    };
  }, [entranceActive, seed, offsetX, offsetY, offsetRotate]);

  const correctDragDelta = useCallback(
    (_event: PointerEvent, info: PanInfo) => {
      const scale = stageScaleRef.current;
      if (scale === 1) return;
      const fixX = info.delta.x * (1 / scale - 1);
      const fixY = info.delta.y * (1 / scale - 1);
      requestAnimationFrame(() => {
        offsetX.set(offsetX.get() + fixX);
        offsetY.set(offsetY.get() + fixY);
      });
    },
    [offsetX, offsetY, stageScaleRef],
  );

  const topPx = scalePillTopPx(pill.topPx) + topOffset;

  return (
    <motion.div
      className={cn(
        "pointer-events-auto absolute cursor-grab touch-none -translate-x-1/2",
        rotated && "flex items-center justify-center",
      )}
      style={{
        left: `calc(50% + ${pill.offsetX}px)`,
        top: topPx,
        ...(rotated && boxWidth != null && boxHeight != null
          ? { width: boxWidth, height: boxHeight }
          : {}),
        x: offsetX,
        y: offsetY,
        rotate: offsetRotate,
        zIndex: 10 + index,
        willChange: "transform",
      }}
      drag
      dragSnapToOrigin
      dragElastic={0.14}
      dragMomentum
      dragTransition={{ bounceStiffness: 200, bounceDamping: 20 }}
      onDrag={correctDragDelta}
      whileDrag={{ scale: 1.05, zIndex: 50, cursor: "grabbing" }}
    >
      <HeroServicePill label={pill.label} rotationDeg={rotationDeg} />
    </motion.div>
  );
}

function HeroServicePill({
  label,
  rotationDeg = 0,
}: {
  label: string;
  rotationDeg?: number;
}) {
  const inner = (
    <span className="inline-flex h-[54px] items-center justify-center whitespace-nowrap rounded-full bg-white/80 px-[26px] py-2 text-lg font-medium leading-[1.3] text-[#13203b] shadow-[0px_0.9px_1px_rgba(101,76,255,0.04)]">
      {label}
    </span>
  );

  if (!rotationDeg) return inner;

  return (
    <div className="shrink-0" style={{ transform: `rotate(${rotationDeg}deg)` }}>
      {inner}
    </div>
  );
}