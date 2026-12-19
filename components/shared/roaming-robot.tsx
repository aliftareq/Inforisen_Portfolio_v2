"use client";

import { motion, useAnimate, useReducedMotion } from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

export const ROAMING_ROBOT_DEFAULT_SPEED = 120;
export const ROAMING_ROBOT_DEFAULT_TELEPORT_CHANCE = 0.3;
export const ROAMING_ROBOT_DEFAULT_PAUSE_RANGE: [number, number] = [0.4, 1.6];
export const ROAMING_ROBOT_DEFAULT_PADDING = 24;
const TELEPORT_MIN_DISTANCE = 200;

type RoamingRobotProps = {
  children: ReactNode;
  speed?: number;
  teleportChance?: number;
  pauseRange?: [number, number];
  padding?: number;
  initialPosition?: { x: number; y: number };
  className?: string;
};

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function sleep(ms: number, isCancelled: () => boolean) {
  return new Promise<void>((resolve) => {
    const start = performance.now();
    const step = (now: number) => {
      if (isCancelled()) {
        resolve();
        return;
      }
      if (now - start >= ms) {
        resolve();
        return;
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function waitWhileHidden(isVisible: () => boolean, isCancelled: () => boolean) {
  return new Promise<void>((resolve) => {
    const check = () => {
      if (isCancelled() || isVisible()) {
        resolve();
        return;
      }
      requestAnimationFrame(check);
    };
    check();
  });
}

export function RoamingRobot({
  children,
  speed = ROAMING_ROBOT_DEFAULT_SPEED,
  teleportChance = ROAMING_ROBOT_DEFAULT_TELEPORT_CHANCE,
  pauseRange = ROAMING_ROBOT_DEFAULT_PAUSE_RANGE,
  padding = ROAMING_ROBOT_DEFAULT_PADDING,
  initialPosition,
  className,
}: RoamingRobotProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const layerRef = useRef<HTMLDivElement>(null);
  const robotMeasureRef = useRef<HTMLDivElement>(null);
  const layerSizeRef = useRef({ width: 0, height: 0 });
  const robotSizeRef = useRef({ width: 0, height: 0 });
  const positionRef = useRef({
    x: initialPosition?.x ?? padding,
    y: initialPosition?.y ?? padding,
  });
  const visibleRef = useRef(
    typeof document !== "undefined"
      ? document.visibilityState === "visible"
      : true,
  );
  const [moveRef, animateMove] = useAnimate<HTMLDivElement>();
  const [teleportRef, animateTeleport] = useAnimate<HTMLDivElement>();
  const [tiltRef, animateTilt] = useAnimate<HTMLDivElement>();

  const measure = useCallback(() => {
    const layer = layerRef.current;
    const robot = robotMeasureRef.current;
    if (layer) {
      const { width, height } = layer.getBoundingClientRect();
      layerSizeRef.current = { width, height };
    }
    if (robot) {
      const { width, height } = robot.getBoundingClientRect();
      robotSizeRef.current = { width, height };
    }
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      visibleRef.current = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const layer = layerRef.current;
    const robot = robotMeasureRef.current;
    if (!layer) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(layer);
    if (robot) observer.observe(robot);
    return () => observer.disconnect();
  }, [measure, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;

    let cancelled = false;
    const isCancelled = () => cancelled;
    const isVisible = () => visibleRef.current;

    const getBounds = () => {
      const { width: lw, height: lh } = layerSizeRef.current;
      const { width: rw, height: rh } = robotSizeRef.current;
      const minX = padding;
      const minY = padding;
      const maxX = Math.max(minX, lw - rw - padding);
      const maxY = Math.max(minY, lh - rh - padding);
      return { minX, minY, maxX, maxY };
    };

    const randomTarget = (avoid?: { x: number; y: number }) => {
      const { minX, minY, maxX, maxY } = getBounds();
      if (maxX <= minX && maxY <= minY) {
        return { x: minX, y: minY };
      }
      for (let attempt = 0; attempt < 32; attempt += 1) {
        const point = {
          x: randomBetween(minX, maxX),
          y: randomBetween(minY, maxY),
        };
        if (!avoid) return point;
        const dist = Math.hypot(point.x - avoid.x, point.y - avoid.y);
        if (dist >= TELEPORT_MIN_DISTANCE) return point;
      }
      return {
        x: maxX > minX ? maxX : minX,
        y: maxY > minY ? maxY : minY,
      };
    };

    const run = async () => {
      while (
        layerSizeRef.current.width < 8 &&
        layerSizeRef.current.height < 8 &&
        !isCancelled()
      ) {
        measure();
        await sleep(80, isCancelled);
      }

      const mover = moveRef.current;
      if (!mover || isCancelled()) return;

      const start = positionRef.current;
      await animateMove(mover, { x: start.x, y: start.y }, { duration: 0 });

      while (!isCancelled()) {
        await waitWhileHidden(isVisible, isCancelled);
        if (isCancelled()) break;

        measure();
        const current = positionRef.current;
        const target = randomTarget();
        const distance = Math.hypot(target.x - current.x, target.y - current.y);
        const duration = Math.min(
          5,
          Math.max(1.2, distance / Math.max(speed, 1)),
        );
        const dx = target.x - current.x;
        const tilt =
          Math.abs(dx) < 2
            ? 0
            : Math.sign(dx) * Math.min(8, 2 + Math.abs(dx) * 0.04);

        const tiltEl = tiltRef.current;
        const movePromise = animateMove(
          mover,
          { x: target.x, y: target.y },
          { duration, ease: "easeInOut" },
        );
        const tiltPromise = tiltEl
          ? animateTilt(
              tiltEl,
              { rotate: tilt },
              { duration: duration * 0.4, ease: "easeOut" },
            )
          : Promise.resolve();

        await Promise.all([movePromise, tiltPromise]);
        positionRef.current = target;

        if (isCancelled()) break;
        await waitWhileHidden(isVisible, isCancelled);
        if (isCancelled()) break;

        await sleep(
          randomBetween(pauseRange[0], pauseRange[1]) * 1000,
          isCancelled,
        );
        if (isCancelled()) break;

        if (Math.random() < teleportChance) {
          const teleportEl = teleportRef.current;
          if (teleportEl) {
            await animateTeleport(
              teleportEl,
              { scale: 0, opacity: 0, filter: "blur(6px)" },
              { duration: 0.3, ease: "easeIn" },
            );
          }

          const next = randomTarget(positionRef.current);
          positionRef.current = next;
          await animateMove(mover, { x: next.x, y: next.y }, { duration: 0 });

          if (teleportEl) {
            await animateTeleport(
              teleportEl,
              { scale: 1, opacity: 1, filter: "blur(0px)" },
              { type: "spring", stiffness: 260, damping: 18 },
            );
          }
        }
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, [
    animateMove,
    animateTeleport,
    animateTilt,
    measure,
    moveRef,
    padding,
    pauseRange,
    reduceMotion,
    speed,
    teleportChance,
    teleportRef,
    tiltRef,
  ]);

  if (reduceMotion) {
    return null;
  }

  const startPos = positionRef.current;

  return (
    <div
      ref={layerRef}
      className={cn(
        "pointer-events-none absolute inset-0 z-30 hidden overflow-visible md:block",
        className,
      )}
      aria-hidden
    >
      <motion.div
        ref={moveRef}
        className="pointer-events-none absolute top-0 left-0 will-change-transform"
        style={{ x: startPos.x, y: startPos.y }}
      >
        <motion.div
          className="pointer-events-none"
          animate={{ y: [-4, 4, -4] }}
          transition={{
            duration: 2,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        >
          <motion.div
            ref={teleportRef}
            className="pointer-events-none origin-center"
          >
            <motion.div
              ref={tiltRef}
              className="pointer-events-none origin-center"
            >
              <div ref={robotMeasureRef} className="inline-block">
                {children}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}