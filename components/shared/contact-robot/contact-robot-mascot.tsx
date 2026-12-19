"use client";

import Image from "next/image";
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { useEffect, type RefObject } from "react";

import { cn } from "@/lib/utils";

import {
  CONTACT_ROBOT_ARM_LEFT,
  CONTACT_ROBOT_ARM_RIGHT,
  CONTACT_ROBOT_BODY,
  CONTACT_ROBOT_DISPLAY_SIZE,
} from "./contact-robot-assets";
import { RobotFace, type RobotFaceExpression } from "./contact-robot-face";

const SIZE = CONTACT_ROBOT_DISPLAY_SIZE;

type ContactRobotMascotProps = {
  measureRef: RefObject<HTMLDivElement | null>;
  expression: RobotFaceExpression;
  lookX: MotionValue<number>;
  lookY: MotionValue<number>;
  positionX: MotionValue<number>;
  leftGesture: MotionValue<number>;
  rightGesture: MotionValue<number>;
  enableEyeTracking?: boolean;
  enableExpressions?: boolean;
  enableArms?: boolean;
  swingPausedRef: RefObject<boolean>;
  talking?: boolean;
};

export function ContactRobotMascot({
  measureRef,
  expression,
  lookX,
  lookY,
  positionX,
  leftGesture,
  rightGesture,
  enableEyeTracking = true,
  enableExpressions = true,
  enableArms = true,
  swingPausedRef,
  talking = false,
}: ContactRobotMascotProps) {
  const leftSwing = useMotionValue(0);
  const rightSwing = useMotionValue(0);
  const xVelocity = useVelocity(positionX);
  const trailLeft = useTransform(xVelocity, [-1200, 0, 1200], [14, 0, -14]);
  const trailRight = useTransform(xVelocity, [-1200, 0, 1200], [-14, 0, 14]);

  const leftArmDisplay = useTransform(
    [leftSwing, leftGesture, trailLeft],
    ([sw, gest, trail]) =>
      enableArms ? (sw as number) + (gest as number) + (trail as number) : 0,
  );
  const rightArmDisplay = useTransform(
    [rightSwing, rightGesture, trailRight],
    ([sw, gest, trail]) =>
      enableArms ? (sw as number) + (gest as number) + (trail as number) : 0,
  );

  useEffect(() => {
    if (!enableArms) return;
    let leftCtrl: ReturnType<typeof animate> | null = null;
    let rightCtrl: ReturnType<typeof animate> | null = null;

    const start = () => {
      if (swingPausedRef.current) return;
      leftCtrl = animate(leftSwing, [-6, 6, -6], {
        duration: 1.6,
        ease: "easeInOut",
        repeat: Infinity,
      });
      rightCtrl = animate(rightSwing, [6, -6, 6], {
        duration: 1.6,
        ease: "easeInOut",
        repeat: Infinity,
        delay: 0.35,
      });
    };

    start();
    const id = window.setInterval(() => {
      if (swingPausedRef.current) {
        leftCtrl?.stop();
        rightCtrl?.stop();
        leftCtrl = null;
        rightCtrl = null;
        return;
      }
      if (!leftCtrl) start();
    }, 250);

    return () => {
      window.clearInterval(id);
      leftCtrl?.stop();
      rightCtrl?.stop();
    };
  }, [enableArms, leftSwing, rightSwing, swingPausedRef]);

  const eyeExpression = enableExpressions ? expression : "idle";
  const armLayer =
    "pointer-events-none absolute inset-0 will-change-transform [transform:translateZ(0)]";

  return (
    <div ref={measureRef} className="relative size-[148px] select-none">
      <motion.div
        className={armLayer}
        style={{
          rotate: rightArmDisplay,
          transformOrigin: "64.3% 71.2%",
        }}
      >
        <Image
          src={CONTACT_ROBOT_ARM_RIGHT}
          alt=""
          width={SIZE}
          height={SIZE}
          sizes="148px"
          priority
          draggable={false}
          className="size-[148px] object-contain"
        />
      </motion.div>

      <Image
        src={CONTACT_ROBOT_BODY}
        alt=""
        width={SIZE}
        height={SIZE}
        sizes="148px"
        priority
        draggable={false}
        className="pointer-events-none relative z-[1] size-[148px] object-contain"
      />

      <RobotFace
        expression={eyeExpression}
        lookX={lookX}
        lookY={lookY}
        enabled={enableEyeTracking}
        talking={talking}
        className="z-[2]"
      />

      <motion.div
        className={cn(armLayer, "z-[3]")}
        style={{
          rotate: leftArmDisplay,
          transformOrigin: "32.3% 58.1%",
        }}
      >
        <Image
          src={CONTACT_ROBOT_ARM_LEFT}
          alt=""
          width={SIZE}
          height={SIZE}
          sizes="148px"
          priority
          draggable={false}
          className="size-[148px] object-contain"
        />
      </motion.div>
    </div>
  );
}