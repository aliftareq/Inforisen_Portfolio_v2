"use client";

import Image from "next/image";
import { animate, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  ORBITAL_STACK_GEOMETRY,
  ORBITAL_STACK_SLOT_ANGLES,
  ORBITAL_STACK_SLOT_CIRCLE,
  ORBITAL_STACK_SLOT_ICON_BOX,
  ORBITAL_STACK_SLOT_RADIUS,
  ORBITAL_STACK_TIMING,
  orbitalStackBrandSrc,
  orbitalStackItems,
  type OrbitalStackIconBox,
  type OrbitalStackItemConfig,
} from "@/data/home/orbital-stack";
import { cn } from "@/lib/utils";

import "@/styles/orbital-stack.css";

const SLOT_COUNT = ORBITAL_STACK_SLOT_ANGLES.length;
const { activeSlotIndex } = ORBITAL_STACK_GEOMETRY;
const WRAP_EXIT_ANGLE = -132;

const itemById = new Map(orbitalStackItems.map((item) => [item.id, item]));

function initialSlotIds(): string[] {
  const ids = orbitalStackItems.map((item) => item.id);
  const visible = ids.slice(0, SLOT_COUNT);
  while (visible.length < SLOT_COUNT) {
    visible.push(ids[0] ?? "placeholder");
  }
  return visible;
}

function initialQueue(): string[] {
  return orbitalStackItems.slice(SLOT_COUNT).map((item) => item.id);
}

function stepSlots(slots: string[], queue: string[]): { slots: string[]; queue: string[] } {
  const top = slots[0];
  const rest = slots.slice(1);
  const nextQueue = [...queue, top];
  const fromQueue = nextQueue.shift();
  return {
    slots: [...rest, fromQueue ?? top],
    queue: nextQueue,
  };
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function roundCoord(value: number): number {
  return Math.round(value * 10) / 10;
}

function resolveIconBox(box: OrbitalStackIconBox): { width: number; height: number } {
  return typeof box === "number" ? { width: box, height: box } : box;
}

function iconBoxLerp(
  fromSlot: number,
  toSlot: number,
  t: number,
): { width: number; height: number } {
  const from = resolveIconBox(ORBITAL_STACK_SLOT_ICON_BOX[fromSlot]!);
  const to = resolveIconBox(ORBITAL_STACK_SLOT_ICON_BOX[toSlot]!);
  return {
    width: roundCoord(lerp(from.width, to.width, t)),
    height: roundCoord(lerp(from.height, to.height, t)),
  };
}

function radiusForSlot(slot: number): number {
  return ORBITAL_STACK_SLOT_RADIUS[slot] ?? ORBITAL_STACK_GEOMETRY.orbitRadiusDefault;
}

function positionFromAngle(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: roundCoord(
      ORBITAL_STACK_GEOMETRY.orbitCenterX + radius * Math.cos(rad),
    ),
    y: roundCoord(
      ORBITAL_STACK_GEOMETRY.orbitCenterY + radius * Math.sin(rad),
    ),
  };
}

function circleTier(circle: number): "inactive" | "mid" | "large" | "active" {
  if (circle >= 57.5) return "active";
  if (circle >= 39) return "large";
  if (circle >= 35) return "mid";
  return "inactive";
}

function interpolateSlotState(
  fromSlot: number,
  progress: number,
  wrapping: boolean,
) {
  const p = progress;
  const toSlot = fromSlot === 0 ? SLOT_COUNT - 1 : fromSlot - 1;

  let angle: number;
  let opacity = 1;

  const fromRadius = radiusForSlot(fromSlot);
  const toRadius = radiusForSlot(toSlot);

  if (wrapping && fromSlot === 0) {
    if (p < 0.45) {
      const local = p / 0.45;
      angle = lerp(ORBITAL_STACK_SLOT_ANGLES[0], WRAP_EXIT_ANGLE, local);
      opacity = lerp(1, 0, local);
    } else {
      angle = ORBITAL_STACK_SLOT_ANGLES[SLOT_COUNT - 1];
      opacity = lerp(0, 1, (p - 0.45) / 0.55);
    }
  } else {
    angle = lerp(ORBITAL_STACK_SLOT_ANGLES[fromSlot], ORBITAL_STACK_SLOT_ANGLES[toSlot], p);
  }

  const virtualSlot =
    wrapping && fromSlot === 0 && p < 0.45
      ? 0
      : wrapping && fromSlot === 0
        ? SLOT_COUNT - 1
        : lerp(fromSlot, toSlot, p);

  const radius = wrapping && fromSlot === 0 && p < 0.45
    ? fromRadius
    : lerp(fromRadius, toRadius, p);

  const circle =
    wrapping && fromSlot === 0 && p < 0.45
      ? ORBITAL_STACK_SLOT_CIRCLE[fromSlot]
      : lerp(ORBITAL_STACK_SLOT_CIRCLE[fromSlot], ORBITAL_STACK_SLOT_CIRCLE[toSlot], p);

  const iconBox =
    wrapping && fromSlot === 0 && p < 0.45
      ? resolveIconBox(ORBITAL_STACK_SLOT_ICON_BOX[fromSlot]!)
      : iconBoxLerp(fromSlot, toSlot, p);

  const { x, y } = positionFromAngle(angle, radius);

  const isActive =
    virtualSlot >= activeSlotIndex - 0.2 && virtualSlot <= activeSlotIndex + 0.2;

  return {
    x,
    y,
    opacity,
    circle: roundCoord(circle),
    iconBox,
    zIndex: isActive ? 50 : Math.round(12 + virtualSlot),
    isActive,
  };
}

function settledSlotState(slot: number) {
  const { x, y } = positionFromAngle(
    ORBITAL_STACK_SLOT_ANGLES[slot],
    radiusForSlot(slot),
  );
  return {
    x,
    y,
    opacity: 1,
    circle: ORBITAL_STACK_SLOT_CIRCLE[slot],
    iconBox: resolveIconBox(ORBITAL_STACK_SLOT_ICON_BOX[slot]!),
    zIndex: slot === activeSlotIndex ? 50 : 12 + slot,
    isActive: slot === activeSlotIndex,
  };
}

type OrbitalStackIconProps = {
  item: OrbitalStackItemConfig;
  fromSlot: number | null;
  currentSlot: number;
  moving: boolean;
  progress: number;
};

function OrbitalStackIcon({
  item,
  fromSlot,
  currentSlot,
  moving,
  progress,
}: OrbitalStackIconProps) {
  const wrapping = moving && fromSlot === 0;
  const style =
    moving && fromSlot !== null
      ? interpolateSlotState(fromSlot, progress, wrapping)
      : settledSlotState(currentSlot);

  const pct = (n: number, total: number) => `${(n / total) * 100}%`;
  const tier = circleTier(style.circle);

  const iconWidthPct = `${(style.iconBox.width / style.circle) * 100}%`;
  const iconHeightPct = `${(style.iconBox.height / style.circle) * 100}%`;

  return (
    <div
      className="pointer-events-none absolute"
      role="img"
      aria-label={item.label}
      style={{
        left: pct(style.x, ORBITAL_STACK_GEOMETRY.width),
        top: pct(style.y, ORBITAL_STACK_GEOMETRY.height),
        width: pct(style.circle, ORBITAL_STACK_GEOMETRY.width),
        height: pct(style.circle, ORBITAL_STACK_GEOMETRY.width),
        opacity: style.opacity,
        zIndex: style.zIndex,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div
        className={cn(
          "orbital-stack-circle size-full",
          tier === "active" && "orbital-stack-circle--active",
          tier === "inactive" && "orbital-stack-circle--inactive",
          tier === "mid" && "orbital-stack-circle--inactive orbital-stack-circle--mid",
          tier === "large" && "orbital-stack-circle--inactive orbital-stack-circle--large",
        )}
        aria-hidden
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- Figma SVG/PNG glyphs */}
        <img
          src={item.iconSrc}
          alt=""
          width={style.iconBox.width}
          height={style.iconBox.height}
          className="orbital-stack-glyph"
          style={{
            width: iconWidthPct,
            height: iconHeightPct,
          }}
          draggable={false}
        />
      </div>
    </div>
  );
}

function resolveIconStyle(
  id: string,
  slotIndex: number,
  moving: boolean,
  progress: number,
  fromSlots: Record<string, number>,
) {
  const fromSlot = moving ? (fromSlots[id] ?? slotIndex) : null;
  const wrapping = moving && fromSlot === 0;
  return moving && fromSlot !== null
    ? interpolateSlotState(fromSlot, progress, wrapping)
    : settledSlotState(slotIndex);
}

export function OrbitalStack({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const [slots, setSlots] = useState(initialSlotIds);
  const [moving, setMoving] = useState(false);
  const [progress, setProgress] = useState(1);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  const slotsRef = useRef(slots);
  const queueRef = useRef(initialQueue());
  const fromSlotsRef = useRef<Record<string, number>>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | undefined>(undefined);
  const animStopRef = useRef<(() => void) | null>(null);

  slotsRef.current = slots;

  const paused = hoverPaused || !inView || !tabVisible;

  const scheduleStep = useCallback(() => {
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      const fromMap: Record<string, number> = {};
      slotsRef.current.forEach((id, index) => {
        fromMap[id] = index;
      });
      fromSlotsRef.current = fromMap;
      setMoving(true);
      setProgress(0);

      animStopRef.current?.();
      const controls = animate(0, 1, {
        duration: ORBITAL_STACK_TIMING.transitionMs / 1000,
        ease: [...ORBITAL_STACK_TIMING.ease],
        onUpdate: (value) => setProgress(value),
        onComplete: () => {
          const stepped = stepSlots(slotsRef.current, queueRef.current);
          queueRef.current = stepped.queue;
          setSlots(stepped.slots);
          setMoving(false);
          setProgress(1);
          scheduleStep();
        },
      });
      animStopRef.current = () => controls.stop();
    }, ORBITAL_STACK_TIMING.pauseMs);
  }, []);

  useEffect(() => {
    if (reduceMotion || paused) {
      window.clearTimeout(timeoutRef.current);
      animStopRef.current?.();
      setMoving(false);
      setProgress(1);
      return;
    }
    scheduleStep();
    return () => {
      window.clearTimeout(timeoutRef.current);
      animStopRef.current?.();
    };
  }, [reduceMotion, paused, scheduleStep]);

  useEffect(() => {
    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? true),
      { threshold: 0.05, rootMargin: "40px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const pct = (n: number, total: number) => `${(n / total) * 100}%`;
  const { width, height } = ORBITAL_STACK_GEOMETRY;
  const lavenderSize = ORBITAL_STACK_GEOMETRY.lavenderRadius * 2;

  let activeOrbitId: string | null = null;
  slots.forEach((id, slotIndex) => {
    const visual = resolveIconStyle(
      id,
      slotIndex,
      moving && !reduceMotion,
      progress,
      fromSlotsRef.current,
    );
    if (visual.isActive) activeOrbitId = id;
  });

  const renderOrbitIcon = (id: string, slotIndex: number, layer = "orbit") => {
    const item = itemById.get(id);
    if (!item) return null;
    const fromSlot = moving ? (fromSlotsRef.current[id] ?? slotIndex) : null;
    return (
      <OrbitalStackIcon
        key={layer === "active" ? `${id}-active-layer` : id}
        item={item}
        fromSlot={fromSlot}
        currentSlot={slotIndex}
        moving={moving && !reduceMotion}
        progress={progress}
      />
    );
  };

  return (
    <div
      ref={rootRef}
      className={cn("relative mx-auto w-full max-w-[352px]", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      role="region"
      aria-label="Orbital technology stack"
    >
      <div className="orbital-stack-stage relative h-full w-full overflow-hidden bg-white">
        <div
          className="absolute z-0 rounded-full"
          style={{
            width: pct(lavenderSize, width),
            height: pct(lavenderSize, height),
            left: pct(
              ORBITAL_STACK_GEOMETRY.lavenderCenter.x -
                ORBITAL_STACK_GEOMETRY.lavenderRadius,
              width,
            ),
            top: pct(
              ORBITAL_STACK_GEOMETRY.lavenderCenter.y -
                ORBITAL_STACK_GEOMETRY.lavenderRadius,
              height,
            ),
            background:
              "linear-gradient(to left, #edeef7 0%, rgba(237, 240, 247, 0) 100%)",
          }}
        />

        {slots.map((id, slotIndex) => {
          if (id === activeOrbitId) return null;
          return renderOrbitIcon(id, slotIndex);
        })}

        <div
          className="pointer-events-none absolute z-20 rounded-full bg-gradient-to-r from-[#f8f9fc] from-[28%] to-[rgba(248,249,252,0)] to-[72.7%] blur-[10px]"
          style={{
            left: pct(-189, width),
            top: pct(-59, height),
            width: pct(486, width),
            height: pct(468, height),
          }}
          aria-hidden
        />

        <div
          className="absolute z-[25] rounded-full blur-[11px]"
          style={{
            width: pct(ORBITAL_STACK_GEOMETRY.glow.width, width),
            height: pct(ORBITAL_STACK_GEOMETRY.glow.height, height),
            left: pct(ORBITAL_STACK_GEOMETRY.glow.left, width),
            top: pct(ORBITAL_STACK_GEOMETRY.glow.top, height),
            background:
              "linear-gradient(142deg, rgba(51, 206, 255, 0.4) 8%, rgba(51, 206, 255, 0) 38%), rgba(255, 255, 255, 0.15)",
          }}
          aria-hidden
        />

        <div
          className="absolute z-30 rounded-full border border-[#709bff] bg-white"
          style={{
            left: pct(ORBITAL_STACK_GEOMETRY.capsule.left, width),
            top: pct(ORBITAL_STACK_GEOMETRY.capsule.top, height),
            width: pct(ORBITAL_STACK_GEOMETRY.capsule.width, width),
            height: pct(ORBITAL_STACK_GEOMETRY.capsule.height, height),
            borderRadius: 9999,
          }}
          aria-hidden
        />

        <div
          className="pointer-events-none absolute z-[35] flex items-center justify-center rounded-full bg-white shadow-[0px_2px_4px_rgba(0,0,0,0.12)]"
          style={{
            left: pct(ORBITAL_STACK_GEOMETRY.activeCenter.x, width),
            top: pct(ORBITAL_STACK_GEOMETRY.activeCenter.y, height),
            width: pct(58, width),
            height: pct(58, width),
            transform: "translate(-50%, -50%)",
          }}
          aria-hidden
        />

        <div
          className="pointer-events-none absolute z-40 flex items-center justify-center rounded-full bg-white shadow-[0px_2px_4px_rgba(0,0,0,0.12)]"
          style={{
            left: pct(ORBITAL_STACK_GEOMETRY.brandCenter.x, width),
            top: pct(ORBITAL_STACK_GEOMETRY.brandCenter.y, height),
            width: pct(58, width),
            height: pct(58, width),
            transform: "translate(-50%, -50%)",
          }}
        >
          <div className="orbital-stack-brand-inner flex h-[72%] w-[72%] items-center justify-center rounded-full bg-[#1687ff] shadow-[0px_2px_3px_rgba(0,0,0,0.12)]">
            <Image
              src={orbitalStackBrandSrc}
              alt="Inforisen"
              width={26}
              height={24}
              unoptimized
              className="orbital-stack-glyph h-[58%] w-[58%] object-contain"
            />
          </div>
        </div>

        {activeOrbitId !== null &&
          renderOrbitIcon(activeOrbitId, slots.indexOf(activeOrbitId), "active")}
      </div>

      <div
        className="pointer-events-none absolute top-[4.2%] right-3 z-10 flex h-[90.4%] w-[14%] items-center justify-center"
        aria-hidden
      >
        <p className="-rotate-90 text-[clamp(1.75rem,14.2vw,50px)] leading-none font-headline whitespace-pre text-[rgba(246,246,246,0.8)]">
          USING{"  "}STACK
        </p>
      </div>
    </div>
  );
}