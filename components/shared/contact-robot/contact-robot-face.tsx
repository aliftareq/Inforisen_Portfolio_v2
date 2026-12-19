"use client";

import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useId, useRef } from "react";

import { cn } from "@/lib/utils";

export type RobotFaceExpression =
  | "idle"
  | "happy"
  | "surprised"
  | "sleepy"
  | "love"
  | "focus"
  | "wink";

const LEFT_CX = 158.5;
const LEFT_CY = 131.5;
const RIGHT_CX = 231;
const RIGHT_CY = 152.5;
const MOUTH_CX = 197;
const MOUTH_CY = 164;

const FADE = { duration: 0.18 } as const;
const RING_BLINK_EXPRESSIONS = new Set<RobotFaceExpression>([
  "idle",
  "focus",
  "surprised",
  "wink",
]);

type RobotFaceProps = {
  expression: RobotFaceExpression;
  lookX: MotionValue<number>;
  lookY: MotionValue<number>;
  enabled?: boolean;
  talking?: boolean;
  className?: string;
};

export function RobotFace({
  expression,
  lookX,
  lookY,
  enabled = true,
  talking = false,
  className,
}: RobotFaceProps) {
  const uid = useId().replace(/:/g, "");
  const blinkLeft = useMotionValue(1);
  const blinkRight = useMotionValue(1);
  const ringScaleLeft = useMotionValue(1);
  const ringScaleRight = useMotionValue(1);
  const talkMouthScaleY = useMotionValue(1);
  const smoothLookX = useSpring(lookX, { stiffness: 220, damping: 26 });
  const smoothLookY = useSpring(lookY, { stiffness: 220, damping: 26 });
  const eyeLookX = useTransform(smoothLookX, (v) => v);
  const eyeLookY = useTransform(smoothLookY, (v) => v);
  const mouthLookX = useTransform(smoothLookX, (v) => v * 0.375);
  const mouthLookY = useTransform(smoothLookY, (v) => v * 0.375);
  const cancelledRef = useRef(false);
  const talkCtrlRef = useRef<ReturnType<typeof animate> | null>(null);

  const ringLeftOpacity =
    expression === "idle" ||
    expression === "focus" ||
    expression === "surprised"
      ? 1
      : 0;
  const ringRightOpacity =
    expression === "idle" ||
    expression === "focus" ||
    expression === "surprised" ||
    expression === "wink"
      ? 1
      : 0;
  const happyBoth =
    expression === "happy" || expression === "love" ? 1 : 0;
  const happyLeftOnly = expression === "wink" ? 1 : 0;
  const sleepyOpacity = expression === "sleepy" ? 1 : 0;
  const loveOpacity = expression === "love" ? 1 : 0;

  const mouthIdleOpacity =
    !talking && (expression === "idle" || expression === "focus") ? 1 : 0;
  const mouthSurprisedOpacity =
    !talking && expression === "surprised" ? 1 : 0;
  const mouthHappyOpacity =
    !talking &&
    (expression === "happy" || expression === "love" || expression === "wink")
      ? 1
      : 0;
  const mouthSleepyOpacity = !talking && expression === "sleepy" ? 1 : 0;
  const mouthTalkOpacity = talking ? 1 : 0;

  useEffect(() => {
    const target = expression === "surprised" ? 1.12 : 1;
    animate(ringScaleLeft, target, {
      type: "spring",
      stiffness: 420,
      damping: 22,
    });
    animate(ringScaleRight, target, {
      type: "spring",
      stiffness: 420,
      damping: 22,
    });
  }, [expression, ringScaleLeft, ringScaleRight]);

  useEffect(() => {
    if (!enabled || !RING_BLINK_EXPRESSIONS.has(expression)) return;
    cancelledRef.current = false;
    let timeout = 0;

    const blinkEye = (left: boolean, right: boolean) => {
      if (left) {
        animate(blinkLeft, [1, 0.1, 1], { duration: 0.14, ease: "easeInOut" });
      }
      if (right) {
        animate(blinkRight, [1, 0.1, 1], {
          duration: 0.14,
          ease: "easeInOut",
        });
      }
    };

    const schedule = () => {
      const wait = 2500 + Math.random() * 2500;
      timeout = window.setTimeout(() => {
        if (cancelledRef.current) return;
        if (expression === "wink") {
          blinkEye(false, true);
        } else {
          blinkEye(true, true);
        }
        schedule();
      }, wait);
    };

    schedule();
    return () => {
      cancelledRef.current = true;
      window.clearTimeout(timeout);
    };
  }, [blinkLeft, blinkRight, enabled, expression]);

  useEffect(() => {
    talkCtrlRef.current?.stop();
    talkCtrlRef.current = null;
    if (!talking) {
      animate(talkMouthScaleY, 1, { duration: 0.12 });
      return;
    }
    talkCtrlRef.current = animate(talkMouthScaleY, [0.5, 1, 0.5], {
      duration: 0.18,
      ease: "easeInOut",
      repeat: Infinity,
    });
    return () => {
      talkCtrlRef.current?.stop();
      talkCtrlRef.current = null;
    };
  }, [talkMouthScaleY, talking]);

  return (
    <svg
      viewBox="0 0 320 320"
      className={cn(
        "pointer-events-none absolute inset-0 size-full select-none",
        className,
      )}
      aria-hidden
    >
      <defs>
        <filter id={`${uid}-glow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter={`url(#${uid}-glow)`}>
        <motion.g
          style={{ x: enabled ? eyeLookX : 0, y: enabled ? eyeLookY : 0 }}
        >
          <motion.g
            style={{
              scale: ringScaleLeft,
              originX: 0.5,
              originY: 0.5,
              scaleY: blinkLeft,
            }}
            animate={{ opacity: ringLeftOpacity }}
            transition={FADE}
          >
            <ellipse
              cx={LEFT_CX}
              cy={LEFT_CY}
              rx={17.5}
              ry={18.5}
              fill="none"
              stroke="#22d3ee"
              strokeWidth={3.4}
              strokeDasharray="0.1 4.3"
              strokeLinecap="round"
            />
            <circle cx={LEFT_CX} cy={LEFT_CY} r={2.6} fill="#7de6ff" />
          </motion.g>

          <motion.g
            style={{
              scale: ringScaleRight,
              originX: 0.5,
              originY: 0.5,
              scaleY: blinkRight,
            }}
            animate={{ opacity: ringRightOpacity }}
            transition={FADE}
          >
            <ellipse
              cx={RIGHT_CX}
              cy={RIGHT_CY}
              rx={16}
              ry={18.5}
              fill="none"
              stroke="#22d3ee"
              strokeWidth={3.4}
              strokeDasharray="0.1 4.3"
              strokeLinecap="round"
            />
            <circle cx={RIGHT_CX} cy={RIGHT_CY} r={2.6} fill="#7de6ff" />
          </motion.g>

          <motion.g
            animate={{ opacity: happyBoth }}
            transition={FADE}
          >
            <path
              d="M141 135 Q158.5 119 176 135"
              fill="none"
              stroke="#22d3ee"
              strokeWidth={3.4}
              strokeLinecap="round"
            />
            <path
              d="M215 156 Q231 141 247 156"
              fill="none"
              stroke="#22d3ee"
              strokeWidth={3.4}
              strokeLinecap="round"
            />
          </motion.g>

          <motion.g
            animate={{ opacity: happyLeftOnly ? 1 : 0 }}
            transition={FADE}
          >
            <path
              d="M141 135 Q158.5 119 176 135"
              fill="none"
              stroke="#22d3ee"
              strokeWidth={3.4}
              strokeLinecap="round"
            />
          </motion.g>

          <motion.g animate={{ opacity: sleepyOpacity }} transition={FADE}>
            <path
              d="M141 134 L176 134"
              fill="none"
              stroke="#22d3ee"
              strokeWidth={3.4}
              strokeLinecap="round"
            />
            <path
              d="M215 155 L247 155"
              fill="none"
              stroke="#22d3ee"
              strokeWidth={3.4}
              strokeLinecap="round"
            />
          </motion.g>

          <motion.g animate={{ opacity: loveOpacity }} transition={FADE}>
            <path
              d={`M ${LEFT_CX} ${LEFT_CY + 4} C ${LEFT_CX - 10} ${LEFT_CY - 6} ${LEFT_CX - 16} ${LEFT_CY + 2} ${LEFT_CX} ${LEFT_CY + 14} C ${LEFT_CX + 16} ${LEFT_CY + 2} ${LEFT_CX + 10} ${LEFT_CY - 6} ${LEFT_CX} ${LEFT_CY + 4} Z`}
              fill="#22d3ee"
            />
            <path
              d={`M ${RIGHT_CX} ${RIGHT_CY + 4} C ${RIGHT_CX - 9} ${RIGHT_CY - 5} ${RIGHT_CX - 15} ${RIGHT_CY + 3} ${RIGHT_CX} ${RIGHT_CY + 15} C ${RIGHT_CX + 15} ${RIGHT_CY + 3} ${RIGHT_CX + 9} ${RIGHT_CY - 5} ${RIGHT_CX} ${RIGHT_CY + 4} Z`}
              fill="#22d3ee"
            />
          </motion.g>
        </motion.g>

        <motion.g
          style={{ x: enabled ? mouthLookX : 0, y: enabled ? mouthLookY : 0 }}
        >
          <motion.g animate={{ opacity: mouthIdleOpacity }} transition={FADE}>
            <path
              d="M186 160 Q197 170 208 160"
              fill="none"
              stroke="#22d3ee"
              strokeWidth={2.6}
              strokeLinecap="round"
            />
          </motion.g>

          <motion.g
            animate={{ opacity: mouthSurprisedOpacity }}
            transition={FADE}
          >
            <ellipse
              cx={MOUTH_CX}
              cy={MOUTH_CY}
              rx={4}
              ry={5.5}
              fill="none"
              stroke="#22d3ee"
              strokeWidth={2.4}
            />
          </motion.g>

          <motion.g animate={{ opacity: mouthHappyOpacity }} transition={FADE}>
            <path d="M184 157 Q197 175 210 157 Z" fill="#22d3ee" />
          </motion.g>

          <motion.g animate={{ opacity: mouthSleepyOpacity }} transition={FADE}>
            <path
              d="M190 162 L204 162"
              fill="none"
              stroke="#22d3ee"
              strokeWidth={2.6}
              strokeLinecap="round"
            />
          </motion.g>

          <motion.g
            style={{
              originX: 0.5,
              originY: 0.5,
              scaleY: talkMouthScaleY,
            }}
            animate={{ opacity: mouthTalkOpacity }}
            transition={FADE}
          >
            <ellipse
              cx={MOUTH_CX}
              cy={MOUTH_CY + 2}
              rx={5}
              ry={7}
              fill="none"
              stroke="#22d3ee"
              strokeWidth={2.4}
            />
          </motion.g>
        </motion.g>
      </g>
    </svg>
  );
}