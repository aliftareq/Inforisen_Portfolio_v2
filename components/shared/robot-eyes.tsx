"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

const MAX = 45;
const spring = { stiffness: 300, damping: 22 };

type RobotEyesProps = {
  size?: number;
  /** Tighter hover for small shells (not used on bottom bar — match top nav default there) */
  variant?: "default" | "compact";
};

export function RobotEyes({ size = 36, variant = "default" }: RobotEyesProps) {
  const compact = variant === "compact";
  const ref = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState(false);
  const reduceMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, spring);
  const y = useSpring(my, spring);
  const pupilX = useTransform(x, (v) => v * 0.6);
  const pupilY = useTransform(y, (v) => v * 0.6);

  useEffect(() => {
    if (reduceMotion) return;

    const move = (e: PointerEvent) => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const angle = Math.atan2(dy, dx);
      const power = Math.min(Math.hypot(dx, dy) / 150, 1);
      mx.set(Math.cos(angle) * MAX * power);
      my.set(Math.sin(angle) * MAX * power);
    };

    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my, reduceMotion]);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    const target = svg.closest("button, a") ?? svg;
    const on = () => setHover(true);
    const off = () => setHover(false);

    const bindings: Array<
      [keyof HTMLElementEventMap, (this: HTMLElement, ev: Event) => void]
    > = [
      ["pointerenter", on],
      ["pointerleave", off],
      ["focus", on],
      ["blur", off],
    ];

    for (const [name, fn] of bindings) {
      target.addEventListener(name, fn);
    }

    return () => {
      for (const [name, fn] of bindings) {
        target.removeEventListener(name, fn);
      }
    };
  }, []);

  return (
    <motion.svg
      ref={ref}
      width={size}
      height={(size * 861) / 979}
      viewBox="0 0 979 861"
      aria-hidden
      style={{
        overflow: "visible",
        flexShrink: 0,
        transformOrigin: "center center",
        transformBox: "fill-box",
      }}
      animate={
        hover && !reduceMotion
          ? compact
            ? { scale: 1.05, rotate: 0, y: 0 }
            : { scale: 1.2, rotate: [0, -10, 10, -6, 0], y: [0, -4, 0] }
          : { scale: 1, rotate: 0, y: 0 }
      }
      transition={{ duration: compact ? 0.2 : 0.5 }}
    >
      <image href="/images/shared/robot-base.webp" width="979" height="861" />

      <motion.g style={{ x, y }}>
        {[349, 656].map((cx) => (
          <g key={cx}>
            <motion.circle
              cx={cx}
              cy="465"
              fill="#f7efff"
              initial={false}
              animate={{
                r: compact ? (hover ? 63 : 62) : hover ? 72 : 62,
              }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            />
            <motion.g style={{ x: pupilX, y: pupilY }}>
              <circle cx={cx} cy="465" r="32" fill="#6a1fe0" />
              <circle cx={cx + 11} cy="453" r="11" fill="#ffffff" />
            </motion.g>
          </g>
        ))}
      </motion.g>
    </motion.svg>
  );
}