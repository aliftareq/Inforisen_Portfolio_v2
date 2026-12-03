"use client";

import Image from "next/image";
import { animate, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  ORBITAL_STACK_GEOMETRY,
  ORBITAL_STACK_SLOT_ANGLES,
  ORBITAL_STACK_TIMING,
  orbitalStackBrandSrc,
  orbitalStackItems,
  type OrbitalStackItemConfig,
} from "@/data/home/orbital-stack";
import { cn } from "@/lib/utils";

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

function positionFromAngle(angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: roundCoord(
      ORBITAL_STACK_GEOMETRY.orbitCenterX +
        ORBITAL_STACK_GEOMETRY.orbitRadius * Math.cos(rad),
    ),
    y: roundCoord(
      ORBITAL_STACK_GEOMETRY.orbitCenterY +
        ORBITAL_STACK_GEOMETRY.orbitRadius * Math.sin(rad),
    ),
  };
}

function diameterForSlot(slot: number): number {
  return slot === activeSlotIndex ? 58 : 34;
}

function opacityForSlot(slot: number): number {
  if (slot === activeSlotIndex) return 1;
  if (slot === 0 || slot === SLOT_COUNT - 1) return 0.4;
  return 0.85;
}

function iconScaleForSlot(slot: number): number {
  return slot === activeSlotIndex ? 1.6 : 1;
}

function interpolateSlotState(
  fromSlot: number,
  progress: number,
  wrapping: boolean,
) {
  const p = progress;
  const toSlot = fromSlot === 0 ? SLOT_COUNT - 1 : fromSlot - 1;

  let angle: number;
  let opacity: number;

  if (wrapping && fromSlot === 0) {
    if (p < 0.45) {
      const local = p / 0.45;
      angle = lerp(ORBITAL_STACK_SLOT_ANGLES[0], WRAP_EXIT_ANGLE, local);
      opacity = lerp(opacityForSlot(0), 0, local);
    } else {
      const local = (p - 0.45) / 0.55;
      angle = ORBITAL_STACK_SLOT_ANGLES[SLOT_COUNT - 1];
      opacity = lerp(0, opacityForSlot(SLOT_COUNT - 1), local);
    }
  } else {
    angle = lerp(ORBITAL_STACK_SLOT_ANGLES[fromSlot], ORBITAL_STACK_SLOT_ANGLES[toSlot], p);
    opacity = lerp(opacityForSlot(fromSlot), opacityForSlot(toSlot), p);
  }

  const virtualSlot = wrapping && fromSlot === 0 && p < 0.45
    ? 0
  : wrapping && fromSlot === 0
    ? SLOT_COUNT - 1
    : lerp(fromSlot, toSlot, p);

  const diameter = lerp(
    diameterForSlot(fromSlot),
    diameterForSlot(toSlot),
    wrapping && fromSlot === 0 && p < 0.45 ? 0 : p,
  );
  const iconScale = lerp(
    iconScaleForSlot(fromSlot),
    iconScaleForSlot(toSlot),
    wrapping && fromSlot === 0 && p < 0.45 ? 0 : p,
  );

  const { x, y } = positionFromAngle(angle);

  return {
    x,
    y,
    opacity,
    diameter: roundCoord(diameter),
    iconScale: roundCoord(iconScale),
    zIndex: Math.round(virtualSlot === activeSlotIndex ? 30 : 10 + virtualSlot),
    isActive: virtualSlot >= activeSlotIndex - 0.25 && virtualSlot <= activeSlotIndex + 0.25,
  };
}

function settledSlotState(slot: number) {
  const { x, y } = positionFromAngle(ORBITAL_STACK_SLOT_ANGLES[slot]);
  return {
    x,
    y,
    opacity: opacityForSlot(slot),
    diameter: diameterForSlot(slot),
    iconScale: iconScaleForSlot(slot),
    zIndex: slot === activeSlotIndex ? 30 : 10 + slot,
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
  const style = moving && fromSlot !== null
    ? interpolateSlotState(fromSlot, progress, wrapping)
    : settledSlotState(currentSlot);

  const pct = (n: number, total: number) => `${(n / total) * 100}%`;

  const shadow = style.isActive
    ? "0px 4px 12px rgba(22, 135, 255, 0.22)"
    : "0px 2px 4px rgba(0, 0, 0, 0.08)";

  const glyphSize = Math.round(style.diameter * 0.42 * style.iconScale);

  return (
    <div
      className="pointer-events-none absolute flex items-center justify-center"
      role="img"
      aria-label={item.label}
      style={{
        left: pct(style.x, ORBITAL_STACK_GEOMETRY.width),
        top: pct(style.y, ORBITAL_STACK_GEOMETRY.height),
        width: pct(style.diameter, ORBITAL_STACK_GEOMETRY.width),
        height: pct(style.diameter, ORBITAL_STACK_GEOMETRY.height),
        opacity: style.opacity,
        zIndex: style.zIndex,
        transform: "translate(-50%, -50%)",
        boxShadow: shadow,
      }}
    >
      <div
        className="flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-[#f3f4f5] bg-white"
        aria-hidden
      >
        {item.iconType === "svg" ? (
          // eslint-disable-next-line @next/next/no-img-element -- local SVG
          <img
            src={item.iconSrc}
            alt=""
            width={glyphSize}
            height={glyphSize}
            className="block max-h-[70%] max-w-[70%] object-contain"
            draggable={false}
          />
        ) : (
          <Image
            src={item.iconSrc}
            alt=""
            width={glyphSize}
            height={glyphSize}
            unoptimized
            draggable={false}
            className="block max-h-[78%] max-w-[78%] object-contain"
          />
        )}
      </div>
    </div>
  );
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
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const pct = (n: number, total: number) => `${(n / total) * 100}%`;
  const { width, height } = ORBITAL_STACK_GEOMETRY;
  const lavenderSize = ORBITAL_STACK_GEOMETRY.lavenderRadius * 2;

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
      <div
        className="relative h-full w-full overflow-hidden rounded-2xl bg-white"
        aria-hidden
      >
        <div
          className="absolute rounded-full"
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

        <div
          className="absolute rounded-full blur-[11px]"
          style={{
            width: pct(165, width),
            height: pct(69, height),
            left: pct(179, width),
            top: pct(121, height),
            background:
              "linear-gradient(142deg, rgba(51, 206, 255, 0.4) 8%, rgba(51, 206, 255, 0) 38%), rgba(255, 255, 255, 0.15)",
          }}
          aria-hidden
        />

        <div
          className="absolute rounded-full border border-[#709bff] bg-white"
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
          className="pointer-events-none absolute flex items-center justify-center rounded-full bg-white shadow-[0px_2px_4px_rgba(0,0,0,0.12)]"
          style={{
            left: pct(ORBITAL_STACK_GEOMETRY.brandCenter.x, width),
            top: pct(ORBITAL_STACK_GEOMETRY.brandCenter.y, height),
            width: pct(58, width),
            height: pct(58, height),
            transform: "translate(-50%, -50%)",
            zIndex: 40,
          }}
        >
          <div className="flex size-[42px] items-center justify-center rounded-full bg-[#1687ff] p-2 shadow-[0px_2px_3px_rgba(0,0,0,0.12)]">
            <Image
              src={orbitalStackBrandSrc}
              alt="Inforisen"
              width={26}
              height={24}
              className="object-contain"
            />
          </div>
        </div>

        {slots.map((id, slotIndex) => {
          const item = itemById.get(id);
          if (!item) return null;
          return (
            <OrbitalStackIcon
              key={id}
              item={item}
              fromSlot={moving ? (fromSlotsRef.current[id] ?? slotIndex) : null}
              currentSlot={slotIndex}
              moving={moving && !reduceMotion}
              progress={progress}
            />
          );
        })}

        <div
          className="pointer-events-none absolute rounded-full bg-gradient-to-r from-[#f8f9fc] from-[28%] to-[rgba(248,249,252,0)] to-[72.7%] blur-[10px]"
          style={{
            left: pct(-189, width),
            top: pct(-59, height),
            width: pct(486, width),
            height: pct(468, height),
          }}
          aria-hidden
        />
      </div>

      <div
        className="pointer-events-none absolute top-[4.2%] right-3 flex h-[90.4%] w-[14%] items-center justify-center"
        aria-hidden
      >
        <p className="-rotate-90 text-[clamp(2.25rem,12vw,3.125rem)] leading-none font-[510] whitespace-pre text-[rgba(200,200,200,0.2)]">
          USING{"  "}STACK
        </p>
      </div>
    </div>
  );
}