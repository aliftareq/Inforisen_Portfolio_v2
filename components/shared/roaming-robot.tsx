"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
  type AnimationPlaybackControls,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

import { ContactRobotMascot } from "./contact-robot/contact-robot-mascot";
import type { RobotFaceExpression } from "./contact-robot/contact-robot-face";
import {
  buildCardTrackGeometry,
  computeEdgeOffsetsForViewport,
  pushOutsideCard,
  type TrackGeometry,
} from "./contact-robot/contact-robot-track";
import { auditRobotClippingAncestors } from "@/lib/contact-robot-clipping-audit";

export {
  CONTACT_ROBOT_ARM_LEFT,
  CONTACT_ROBOT_ARM_RIGHT,
  CONTACT_ROBOT_BODY,
} from "./contact-robot/contact-robot-assets";

export const ROAMING_ROBOT_DEFAULT_SPEED = 140;
export const ROAMING_ROBOT_DEFAULT_TELEPORT_CHANCE = 0.25;
export const ROAMING_ROBOT_DEFAULT_PAUSE_RANGE: [number, number] = [0.5, 2.2];
export const ROAMING_ROBOT_DEFAULT_LANE_RANGE: [number, number] = [-8, 40];
export const ROAMING_ROBOT_DEFAULT_EDGE_OFFSET = 92;
export const ROAMING_ROBOT_DEFAULT_CORNER_RADIUS = 64;
export const ROAMING_ROBOT_DEFAULT_STAY_AFTER_RELEASE = 0;

export const ROAMING_ROBOT_DEFAULT_BUBBLE_MESSAGES = [
  "Hi there! 👋",
  "Have a project in mind?",
  "Let's build something great!",
  "I'm all ears 🤖",
] as const;

export type RoamingRobotInteractions = {
  hover: boolean;
  click: boolean;
  drag: boolean;
  teleport: boolean;
  roam: boolean;
};

const DEFAULT_INTERACTIONS: RoamingRobotInteractions = {
  hover: true,
  click: true,
  drag: true,
  teleport: true,
  roam: true,
};

const LOOK_X_MAX = 9;
const LOOK_Y_MAX = 6;
const FACING_VX_THRESHOLD = 60;
const FACING_FLIP_MIN_MS = 600;
const POINTER_NEAR_PX = 400;
const POINTER_NEAR_MS = 2000;
const VIEWPORT_MARGIN = 8;
/** Safe inset for viewport roaming / drag (px). */
const ROAM_MARGIN = 12;
const ROAM_Y_MAX_RATIO = 0.72;
const TELEPORT_MIN_FRAC = 0.25;
const CLICK_MOVE_PX = 4;
const CLICK_MS = 250;
const ROAM_EASINGS = ["easeInOut", "circInOut", "backInOut"] as const;
const PEEK_LANE_BOOST = 80;
const PEEK_HOLD_MS = 1500;
const MASCOT_ART_PX = 148;

function robotDisplaySizeForViewport() {
  const w = document.documentElement.clientWidth;
  if (w >= 1024) return 148;
  if (w >= 640) return 112;
  return 88;
}

function readViewportSize() {
  return {
    w: document.documentElement.clientWidth,
    h: window.innerHeight,
  };
}

type ExprSource =
  | "love"
  | "hold"
  | "tap"
  | "release"
  | "hover"
  | "focus"
  | "sleepy"
  | "idle"
  | "teleport"
  | "wake";

const EXPR_SOURCE_PRIORITY: Record<ExprSource, number> = {
  love: 100,
  hold: 90,
  tap: 85,
  release: 75,
  hover: 60,
  teleport: 58,
  focus: 50,
  wake: 45,
  sleepy: 40,
  idle: 10,
};

type RobotMode = "roaming" | "held" | "returning";

type LayerBox = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type RoamingRobotProps = {
  sectionRef: RefObject<HTMLElement | null>;
  cardRef: RefObject<HTMLElement | null>;
  speed?: number;
  teleportChance?: number;
  pauseRange?: [number, number];
  edgeOffset?: number;
  cornerRadius?: number;
  stayAfterRelease?: number;
  laneRange?: [number, number];
  bubbleMessages?: readonly string[];
  interactions?: Partial<RoamingRobotInteractions>;
  enableEyeTracking?: boolean;
  enableExpressions?: boolean;
  enableArms?: boolean;
  pauseOnHover?: boolean;
  debug?: boolean;
  className?: string;
};

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function perimeterDelta(from: number, to: number, perimeter: number) {
  let d = Math.abs(to - from) % perimeter;
  if (d > perimeter / 2) d = perimeter - d;
  return d;
}

function sleep(ms: number, isCancelled: () => boolean) {
  return new Promise<void>((resolve) => {
    const start = performance.now();
    const tick = (now: number) => {
      if (isCancelled()) {
        resolve();
        return;
      }
      if (now - start >= ms) {
        resolve();
        return;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function waitUntilActive(
  isActive: () => boolean,
  isCancelled: () => boolean,
) {
  return new Promise<void>((resolve) => {
    const tick = () => {
      if (isCancelled()) {
        resolve();
        return;
      }
      if (isActive()) {
        resolve();
        return;
      }
      requestAnimationFrame(tick);
    };
    tick();
  });
}

function cancelAll(set: Set<() => void>) {
  const fns = Array.from(set);
  set.clear();
  fns.forEach((fn) => fn());
}

function awaitAnimationControl(
  ctrl: AnimationPlaybackControls,
  cancels: Set<() => void>,
): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const cancel = () => {
      ctrl.stop();
      finish();
    };
    function finish() {
      if (settled) return;
      settled = true;
      cancels.delete(cancel);
      resolve();
    }
    cancels.add(cancel);
    void ctrl.finished.then(finish).catch(finish);
  });
}

function TrackDebugOverlay({
  geom,
  cardWidth,
  cardHeight,
}: {
  geom: TrackGeometry;
  cardWidth: number;
  cardHeight: number;
}) {
  const pad = 80;
  return (
    <svg
      className="pointer-events-none absolute overflow-visible"
      style={{ left: 0, top: 0, overflow: "visible" }}
      width={cardWidth}
      height={cardHeight}
      viewBox={`${geom.left - pad} ${geom.top - pad} ${geom.width + pad * 2} ${geom.height + pad * 2}`}
      aria-hidden
    >
      <rect
        x={0}
        y={0}
        width={cardWidth}
        height={cardHeight}
        fill="none"
        stroke="rgb(239 68 68)"
        strokeWidth={2}
      />
      <rect
        x={geom.left}
        y={geom.top}
        width={geom.width}
        height={geom.height}
        rx={geom.radius}
        fill="none"
        stroke="rgb(59 130 246)"
        strokeWidth={2}
        strokeDasharray="8 6"
      />
    </svg>
  );
}

export function RoamingRobot({
  sectionRef,
  cardRef,
  speed = ROAMING_ROBOT_DEFAULT_SPEED,
  teleportChance = ROAMING_ROBOT_DEFAULT_TELEPORT_CHANCE,
  pauseRange = ROAMING_ROBOT_DEFAULT_PAUSE_RANGE,
  edgeOffset = ROAMING_ROBOT_DEFAULT_EDGE_OFFSET,
  cornerRadius = ROAMING_ROBOT_DEFAULT_CORNER_RADIUS,
  stayAfterRelease = ROAMING_ROBOT_DEFAULT_STAY_AFTER_RELEASE,
  laneRange = ROAMING_ROBOT_DEFAULT_LANE_RANGE,
  bubbleMessages = ROAMING_ROBOT_DEFAULT_BUBBLE_MESSAGES,
  interactions: interactionsProp,
  enableEyeTracking = true,
  enableExpressions = true,
  enableArms = true,
  pauseOnHover = false,
  debug = false,
  className,
}: RoamingRobotProps) {
  const interactions = { ...DEFAULT_INTERACTIONS, ...interactionsProp };
  const reduceMotion = useReducedMotion() ?? false;

  const [expression, setExpression] = useState<RobotFaceExpression>("idle");
  const [talking, setTalking] = useState(false);
  const [robotDisplayPx, setRobotDisplayPx] = useState(MASCOT_ART_PX);
  const [debugGeom, setDebugGeom] = useState<TrackGeometry | null>(null);
  const [debugCardSize, setDebugCardSize] = useState({ width: 0, height: 0 });
  const [mounted, setMounted] = useState(false);
  const [layerBox, setLayerBox] = useState<LayerBox>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
  });
  const cardViewportRef = useRef({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
  });

  const layerRef = useRef<HTMLDivElement>(null);
  const robotMeasureRef = useRef<HTMLDivElement>(null);
  const bubbleElRef = useRef<HTMLDivElement>(null);
  const cardSizeRef = useRef({ width: 0, height: 0 });
  const robotWrapperRef = useRef<HTMLDivElement>(null);
  const robotSizeRef = useRef({ width: 148, height: 148 });
  const trackGeomRef = useRef<TrackGeometry | null>(null);
  const viewportSizeRef = useRef({ w: 0, h: 0 });

  const modeRef = useRef<RobotMode>("roaming");
  const runIdRef = useRef(0);
  const roamCancelsRef = useRef<Set<() => void>>(new Set());
  const lastActivityAtRef = useRef(Date.now());
  const tabVisibleRef = useRef(true);
  const sectionInViewRef = useRef(true);
  const isHoveringRef = useRef(false);
  const suppressHoverPauseRef = useRef(false);
  const swingPausedRef = useRef(false);
  const isTrackMovingRef = useRef(false);
  const isIdleOnTrackRef = useRef(true);
  const roamDirectionRef = useRef(1);
  const lastMouseMoveRef = useRef(Date.now());
  const reactionTimerRef = useRef(0);
  const facingRef = useRef<1 | -1>(1);
  const lastFacingFlipAtRef = useRef(0);
  const pointerClientRef = useRef({ x: 0, y: 0, t: 0 });
  const pointerNearAtRef = useRef(0);
  const lastLookAheadAtRef = useRef(0);
  const cosmeticPlaybackRef = useRef<AnimationPlaybackControls[]>([]);
  const idleSwayCtrlRef = useRef<AnimationPlaybackControls | null>(null);
  const releaseHandledRef = useRef(false);
  const windowPointerUpRef = useRef<((e: PointerEvent) => void) | null>(null);
  const startRoamingRef = useRef<() => void>(() => {});
  const pointerRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    startTime: number;
    grabOffsetX: number;
    grabOffsetY: number;
    target: HTMLElement | null;
  } | null>(null);

  const setMode = useCallback((to: RobotMode) => {
    const from = modeRef.current;
    if (from === to) return;
    if (process.env.NODE_ENV !== "production") {
      console.debug("[robot] mode", from, "->", to);
    }
    modeRef.current = to;
  }, []);

  const touchActivity = useCallback(() => {
    lastActivityAtRef.current = Date.now();
  }, []);

  const clearReactionTimer = useCallback(() => {
    window.clearTimeout(reactionTimerRef.current);
    reactionTimerRef.current = 0;
  }, []);

  type ExprEntry = { name: RobotFaceExpression; until: number };

  const exprSourcesRef = useRef<Map<ExprSource, ExprEntry>>(new Map());
  const exprTimerRef = useRef(0);
  const recomputeRef = useRef<() => void>(() => {});

  const recomputeExpression = useCallback(() => {
    window.clearTimeout(exprTimerRef.current);
    const now = Date.now();
    let best: ExprSource | null = null;
    let nextExpiry = Number.POSITIVE_INFINITY;
    for (const [source, entry] of Array.from(exprSourcesRef.current.entries())) {
      if (entry.until && entry.until <= now) {
        exprSourcesRef.current.delete(source);
        continue;
      }
      if (entry.until) nextExpiry = Math.min(nextExpiry, entry.until);
      if (
        best === null ||
        EXPR_SOURCE_PRIORITY[source] > EXPR_SOURCE_PRIORITY[best]
      ) {
        best = source;
      }
    }
    setExpression(best ? exprSourcesRef.current.get(best)!.name : "idle");
    if (Number.isFinite(nextExpiry)) {
      exprTimerRef.current = window.setTimeout(
        () => recomputeRef.current(),
        Math.max(0, nextExpiry - now) + 5,
      );
    }
  }, []);
  recomputeRef.current = recomputeExpression;

  const setRobotExpression = useCallback(
    (name: RobotFaceExpression, source: ExprSource, durationMs?: number) => {
      if (!enableExpressions) return;
      exprSourcesRef.current.set(source, {
        name,
        until: durationMs ? Date.now() + durationMs : 0,
      });
      recomputeExpression();
    },
    [enableExpressions, recomputeExpression],
  );

  const clearExpressionSource = useCallback(
    (source: ExprSource) => {
      if (exprSourcesRef.current.delete(source)) recomputeExpression();
    },
    [recomputeExpression],
  );

  const stopCosmeticAnimations = useCallback(() => {
    clearReactionTimer();
    cosmeticPlaybackRef.current.forEach((ctrl) => ctrl.stop());
    cosmeticPlaybackRef.current = [];
  }, [clearReactionTimer]);

  const playCosmetic = useCallback((ctrl: AnimationPlaybackControls) => {
    cosmeticPlaybackRef.current.push(ctrl);
    void ctrl.finished.finally(() => {
      cosmeticPlaybackRef.current = cosmeticPlaybackRef.current.filter(
        (c) => c !== ctrl,
      );
    });
    return ctrl;
  }, []);

  const s = useMotionValue(0);
  const lane = useMotionValue(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const scaleX = useMotionValue(1);
  const scaleY = useMotionValue(1);
  const opacity = useMotionValue(1);
  const bobY = useMotionValue(0);
  const jumpY = useMotionValue(0);
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);
  const leftGesture = useMotionValue(0);
  const rightGesture = useMotionValue(0);
  const bubbleOpacity = useMotionValue(0);
  const bubbleScale = useMotionValue(0.92);
  const idleSwayZ = useMotionValue(0);
  const isIdleMotion = useMotionValue(1);
  const yaw = useMotionValue(0);

  const xVel = useVelocity(x);
  const yVel = useVelocity(y);
  const svx = useSpring(xVel, { stiffness: 120, damping: 18 });
  const svy = useSpring(yVel, { stiffness: 120, damping: 18 });

  const bankZ = useTransform([svx, svy], ([vx, vy]) => {
    if (reduceMotion) return 0;
    const a = clamp((vx as number) * 0.035, -20, 20);
    const b = clamp((vy as number) * 0.012, -8, 8);
    return a + b;
  });
  const nodX = useTransform(svy, (vy) =>
    reduceMotion ? 0 : clamp(-vy * 0.02, -12, 12),
  );

  const rotateZ = useTransform(
    [bankZ, idleSwayZ, isIdleMotion],
    ([bank, sway, idle]) =>
      reduceMotion
        ? 0
        : (bank as number) + (sway as number) * (idle as number),
  );

  const cancelRoamAnimation = useCallback(
    () => cancelAll(roamCancelsRef.current),
    [],
  );

  const cancelLookAnimation = useCallback(() => {
    lookX.stop();
    lookY.stop();
  }, [lookX, lookY]);

  const refreshViewportSize = useCallback(() => {
    viewportSizeRef.current = readViewportSize();
  }, []);

  const getRoamBounds = useCallback(() => {
    const { w: vw, h: vh } = viewportSizeRef.current;
    const { width: rw, height: rh } = robotSizeRef.current;
    const minX = ROAM_MARGIN;
    const maxX = Math.max(ROAM_MARGIN, vw - rw - ROAM_MARGIN);
    const maxY = Math.max(
      ROAM_MARGIN,
      (vh - rh - ROAM_MARGIN) * ROAM_Y_MAX_RATIO,
    );
    return { minX, maxX, minY: ROAM_MARGIN, maxY, vw, vh, rw, rh };
  }, []);

  const getCardClearance = useCallback(() => {
    const half =
      Math.max(robotSizeRef.current.width, robotSizeRef.current.height) / 2;
    return Math.max(88, half + 16);
  }, []);

  const getCardRectViewport = useCallback(() => {
    const v = cardViewportRef.current;
    return {
      left: v.left,
      top: v.top,
      width: v.width,
      height: v.height,
    };
  }, []);

  const getViewportCenterClampX = useCallback(() => {
    const { w: vw } = viewportSizeRef.current;
    return { min: VIEWPORT_MARGIN, max: vw - VIEWPORT_MARGIN };
  }, []);

  const resolveRobotTopLeft = useCallback(
    (topLeftX: number, topLeftY: number) => {
      const { width: rw, height: rh } = robotSizeRef.current;
      const center = { x: topLeftX + rw / 2, y: topLeftY + rh / 2 };
      const pushed = pushOutsideCard(
        center,
        getCardRectViewport(),
        getCardClearance(),
        getViewportCenterClampX(),
      );
      return { x: pushed.x - rw / 2, y: pushed.y - rh / 2 };
    },
    [getCardClearance, getCardRectViewport, getViewportCenterClampX],
  );

  const clampToRoamBounds = useCallback(
    (px: number, py: number) => {
      const b = getRoamBounds();
      return {
        x: clamp(px, b.minX, b.maxX),
        y: clamp(py, b.minY, b.maxY),
      };
    },
    [getRoamBounds],
  );

  const clampToRoamBoundsOutsideCard = useCallback(
    (px: number, py: number) => {
      const roamed = clampToRoamBounds(px, py);
      return resolveRobotTopLeft(roamed.x, roamed.y);
    },
    [clampToRoamBounds, resolveRobotTopLeft],
  );

  const pickBiasedRoamTarget = useCallback(() => {
    const b = getRoamBounds();
    for (let i = 0; i < 32; i += 1) {
      const tx = randomBetween(b.minX, b.maxX);
      const upper = Math.random() < 0.65;
      const ry = upper
        ? randomBetween(0.06, 0.38)
        : randomBetween(0.38, 0.7);
      const ty = clamp(ry * b.vh, b.minY, b.maxY);
      const resolved = clampToRoamBoundsOutsideCard(tx, ty);
      const { width: rw, height: rh } = robotSizeRef.current;
      const cx = resolved.x + rw / 2;
      const cy = resolved.y + rh / 2;
      const clearance = getCardClearance();
      const card = getCardRectViewport();
      const exL = card.left - clearance;
      const exT = card.top - clearance;
      const exR = card.left + card.width + clearance;
      const exB = card.top + card.height + clearance;
      if (cx < exL || cx > exR || cy < exT || cy > exB) {
        return resolved;
      }
    }
    return clampToRoamBoundsOutsideCard(b.minX, b.minY);
  }, [
    clampToRoamBoundsOutsideCard,
    getCardClearance,
    getCardRectViewport,
    getRoamBounds,
  ]);

  const clampRobotToRoamBounds = useCallback(() => {
    if (modeRef.current !== "roaming") return;
    lastActivityAtRef.current = Date.now();
    const c = clampToRoamBoundsOutsideCard(x.get(), y.get());
    x.set(c.x);
    y.set(c.y);
  }, [clampToRoamBoundsOutsideCard, x, y]);

  const enforceOutsideCardWhileRoaming = useCallback(() => {
    const mode = modeRef.current;
    if (mode === "held" || (mode !== "roaming" && mode !== "returning")) {
      return;
    }
    const { width: rw, height: rh } = robotSizeRef.current;
    const clearance = getCardClearance();
    const card = getCardRectViewport();
    const exL = card.left - clearance;
    const exT = card.top - clearance;
    const exR = card.left + card.width + clearance;
    const exB = card.top + card.height + clearance;
    const cx = x.get() + rw / 2;
    const cy = y.get() + rh / 2;
    if (cx < exL || cx > exR || cy < exT || cy > exB) return;
    const resolved = resolveRobotTopLeft(x.get(), y.get());
    if (resolved.x !== x.get()) x.set(resolved.x);
    if (resolved.y !== y.get()) y.set(resolved.y);
  }, [getCardClearance, getCardRectViewport, resolveRobotTopLeft, x, y]);

  const animateLook = useCallback(
    (targetX: number, targetY: number) => {
      const lx = clamp(targetX, -LOOK_X_MAX, LOOK_X_MAX) * facingRef.current;
      const ly = clamp(targetY, -LOOK_Y_MAX, LOOK_Y_MAX);
      const duration = randomBetween(0.25, 0.4);
      animate(lookX, lx, { duration, ease: [0.4, 0, 0.2, 1] });
      animate(lookY, ly, { duration, ease: [0.4, 0, 0.2, 1] });
    },
    [lookX, lookY],
  );

  const lookFromCardDelta = useCallback(
    (dx: number, dy: number) => {
      const len = Math.hypot(dx, dy);
      if (len < 4) {
        animateLook(0, 0);
        return;
      }
      const strength = Math.min(1, len / 180);
      animateLook(
        (dx / len) * strength * LOOK_X_MAX,
        (dy / len) * strength * LOOK_Y_MAX,
      );
    },
    [animateLook],
  );

  const setFacing = useCallback(
    (next: 1 | -1, withAnimation: boolean) => {
      if (facingRef.current === next) return;
      facingRef.current = next;
      lastFacingFlipAtRef.current = Date.now();
      lookX.stop();
      lookX.set(-lookX.get());
      const targetYaw = next === 1 ? 0 : 180;
      if (!withAnimation || reduceMotion) {
        yaw.set(targetYaw);
        return;
      }
      animate(yaw, targetYaw, {
        type: "spring",
        stiffness: 220,
        damping: 22,
      });
    },
    [lookX, reduceMotion, yaw],
  );

  const updateFacingFromVelocity = useCallback(() => {
    if (reduceMotion || modeRef.current !== "roaming") return;
    const vx = svx.get();
    const now = Date.now();
    if (
      Math.abs(vx) > FACING_VX_THRESHOLD &&
      now - lastFacingFlipAtRef.current >= FACING_FLIP_MIN_MS
    ) {
      const sign: 1 | -1 = vx > 0 ? 1 : -1;
      if (sign !== facingRef.current) {
        setFacing(sign, true);
      }
    }
  }, [reduceMotion, setFacing, svx]);

  const updateFacingWhenPaused = useCallback(() => {
    if (reduceMotion) return;
    const { left, top, width, height } = cardViewportRef.current;
    const ptr = pointerClientRef.current;
    const inSection =
      ptr.t > 0 &&
      Date.now() - ptr.t < 8000 &&
      ptr.x >= left &&
      ptr.x <= left + width &&
      ptr.y >= top &&
      ptr.y <= top + height;

    const { width: rw } = robotSizeRef.current;
    const rcx = x.get() + rw / 2;
    if (inSection) {
      setFacing(ptr.x >= rcx ? 1 : -1, true);
      return;
    }
    setFacing(rcx >= viewportSizeRef.current.w / 2 ? 1 : -1, true);
  }, [reduceMotion, setFacing, x]);

  const stopRoamLoopAnimations = useCallback(() => {
    cancelRoamAnimation();
    cancelLookAnimation();
    idleSwayCtrlRef.current?.stop();
    idleSwayCtrlRef.current = null;
  }, [cancelLookAnimation, cancelRoamAnimation]);

  const ensureRobotInRoamBounds = useCallback(() => {
    clampRobotToRoamBounds();
  }, [clampRobotToRoamBounds]);

  const rebuildTrackFromCard = useCallback(() => {
    const { width, height } = cardSizeRef.current;
    if (width < 8 || height < 8) return null;
    const rect = cardViewportRef.current;
    const robotRadius = Math.max(
      robotSizeRef.current.width,
      robotSizeRef.current.height,
    ) / 2;
    const offsets = computeEdgeOffsetsForViewport(
      rect,
      edgeOffset,
      robotRadius,
      VIEWPORT_MARGIN,
    );
    const geom = buildCardTrackGeometry(
      cardSizeRef.current,
      offsets,
      cornerRadius,
    );
    trackGeomRef.current = geom;
    if (debug) {
      setDebugGeom(geom);
      setDebugCardSize({ ...cardSizeRef.current });
    }
    if (geom && modeRef.current === "roaming") {
      ensureRobotInRoamBounds();
    }
    return geom;
  }, [cornerRadius, debug, edgeOffset, ensureRobotInRoamBounds]);

  const syncLayerLayout = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    cardViewportRef.current = {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };
    cardSizeRef.current = { width: rect.width, height: rect.height };
    refreshViewportSize();
    const displayPx = robotDisplaySizeForViewport();
    robotSizeRef.current = { width: displayPx, height: displayPx };
    setRobotDisplayPx((prev) => (prev === displayPx ? prev : displayPx));
    setLayerBox((prev) => {
      const next = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
      return prev.left === next.left &&
        prev.top === next.top &&
        prev.width === next.width &&
        prev.height === next.height
        ? prev
        : next;
    });
    rebuildTrackFromCard();
    ensureRobotInRoamBounds();
  }, [
    cardRef,
    ensureRobotInRoamBounds,
    rebuildTrackFromCard,
    refreshViewportSize,
  ]);

  const startIdleSway = useCallback(() => {
    idleSwayCtrlRef.current?.stop();
    idleSwayCtrlRef.current = animate(idleSwayZ, [-3, 3, -3], {
      duration: 3,
      ease: "easeInOut",
      repeat: Infinity,
    });
  }, [idleSwayZ]);

  const stopIdleSway = useCallback(() => {
    idleSwayCtrlRef.current?.stop();
    idleSwayCtrlRef.current = null;
    playCosmetic(
      animate(idleSwayZ, 0, { type: "spring", stiffness: 120, damping: 18 }),
    );
  }, [idleSwayZ, playCosmetic]);

  const setIdleState = useCallback(
    (idle: boolean) => {
      isIdleOnTrackRef.current = idle;
      isIdleMotion.set(idle ? 1 : 0);
      if (idle && modeRef.current === "roaming" && !reduceMotion) {
        startIdleSway();
      } else {
        stopIdleSway();
      }
    },
    [isIdleMotion, reduceMotion, startIdleSway, stopIdleSway],
  );

  const measureRobot = useCallback(() => {
    const displayPx = robotDisplaySizeForViewport();
    robotSizeRef.current = { width: displayPx, height: displayPx };
    setRobotDisplayPx((prev) => (prev === displayPx ? prev : displayPx));
    rebuildTrackFromCard();
  }, [rebuildTrackFromCard]);

  const isActive = useCallback(
    () => tabVisibleRef.current && sectionInViewRef.current,
    [],
  );

  const runLookAroundDuringPause = useCallback(
    async (runId: number, pauseMs: number) => {
      const endAt = performance.now() + pauseMs;
      while (performance.now() < endAt && runId === runIdRef.current) {
        if (modeRef.current !== "roaming" || !isIdleOnTrackRef.current) {
          await sleep(80, () => runId !== runIdRef.current);
          continue;
        }
        await sleep(randomBetween(300, 900), () => runId !== runIdRef.current);
        if (runId !== runIdRef.current || performance.now() >= endAt) return;

        const { width: rw, height: rh } = robotSizeRef.current;
        const { left, top } = cardViewportRef.current;
        const rcx = x.get() + rw / 2 - left;
        const rcy = y.get() + rh / 2 - top;
        const geom = trackGeomRef.current;
        const choices: [number, number][] = [
          [-LOOK_X_MAX, 0],
          [LOOK_X_MAX, 0],
          [0, -LOOK_Y_MAX],
          [0, LOOK_Y_MAX],
        ];
        if (geom) {
          const dx = geom.card.width / 2 - rcx;
          const dy = geom.card.height / 2 - rcy;
          const len = Math.hypot(dx, dy) || 1;
          choices.push([
            (dx / len) * LOOK_X_MAX,
            (dy / len) * LOOK_Y_MAX,
          ]);
        }
        const ptr = pointerClientRef.current;
        if (Date.now() - ptr.t < POINTER_NEAR_MS) {
          const dx = ptr.x - left - rcx;
          const dy = ptr.y - top - rcy;
          const len = Math.hypot(dx, dy) || 1;
          choices.push([
            (dx / len) * LOOK_X_MAX,
            (dy / len) * LOOK_Y_MAX,
          ]);
        }
        const pick = choices[Math.floor(Math.random() * choices.length)] ?? [
          0, 0,
        ];
        animateLook(pick[0], pick[1]);
        await sleep(randomBetween(600, 1200), () => runId !== runIdRef.current);
        if (runId !== runIdRef.current) return;
        animateLook(0, 0);
      }
    },
    [animateLook, x, y],
  );

  const updateBubblePlacement = useCallback(() => {
    const el = bubbleElRef.current;
    if (!el) return;
    el.dataset.placement = y.get() < 90 ? "below" : "above";
  }, [y]);

  const showBubble = useCallback(() => {
    const line =
      bubbleMessages[Math.floor(Math.random() * bubbleMessages.length)] ??
      bubbleMessages[0];
    updateBubblePlacement();
    if (bubbleElRef.current) bubbleElRef.current.textContent = line;
    setTalking(true);
    playCosmetic(animate(bubbleOpacity, 1, { duration: 0.22, ease: "easeOut" }));
    playCosmetic(
      animate(bubbleScale, 1, {
        type: "spring",
        stiffness: 380,
        damping: 24,
      }),
    );
  }, [
    bubbleMessages,
    bubbleOpacity,
    bubbleScale,
    playCosmetic,
    updateBubblePlacement,
  ]);

  const hideBubble = useCallback(() => {
    setTalking(false);
    playCosmetic(animate(bubbleOpacity, 0, { duration: 0.2, ease: "easeIn" }));
    playCosmetic(
      animate(bubbleScale, 0.92, { duration: 0.2, ease: "easeIn" }),
    );
  }, [bubbleOpacity, bubbleScale, playCosmetic]);

  const runTapReaction = useCallback(() => {
    if (!interactions.click) return;
    const tapFace: RobotFaceExpression =
      Math.random() < 0.5 ? "happy" : "wink";
    setRobotExpression(tapFace, "tap", 1600);
    showBubble();
    updateBubblePlacement();
    playCosmetic(
      animate(jumpY, [null, -30, 0], {
        duration: 0.55,
        times: [0, 0.4, 1],
        ease: ["easeOut", "easeIn"],
      }),
    );
    playCosmetic(
      animate(scaleY, [null, 0.88, 1.06, 1], {
        duration: 0.5,
        times: [0, 0.15, 0.5, 1],
        ease: "easeInOut",
      }),
    );
    playCosmetic(
      animate(scaleX, [null, 1.08, 0.97, 1], {
        duration: 0.5,
        times: [0, 0.15, 0.5, 1],
        ease: "easeInOut",
      }),
    );
    clearReactionTimer();
    reactionTimerRef.current = window.setTimeout(() => {
      hideBubble();
    }, 1600);
  }, [
    clearReactionTimer,
    hideBubble,
    interactions.click,
    jumpY,
    playCosmetic,
    scaleX,
    scaleY,
    setRobotExpression,
    showBubble,
    updateBubblePlacement,
  ]);

  const runHoldReaction = useCallback(() => {
    stopCosmeticAnimations();
    hideBubble();
    setRobotExpression("surprised", "hold");
    if (enableArms) {
      swingPausedRef.current = true;
      leftGesture.set(-35);
      rightGesture.set(35);
    }
    playCosmetic(
      animate(jumpY, -6, { type: "spring", stiffness: 400, damping: 22 }),
    );
    playCosmetic(
      animate(scale, 0.96, { type: "spring", stiffness: 360, damping: 20 }),
    );
  }, [
    enableArms,
    jumpY,
    leftGesture,
    playCosmetic,
    rightGesture,
    scale,
    hideBubble,
    setRobotExpression,
    stopCosmeticAnimations,
  ]);

  const runReleaseReaction = useCallback(() => {
    swingPausedRef.current = false;
    void Promise.all([
      animate(leftGesture, 0, { type: "spring", stiffness: 280, damping: 20 })
        .finished,
      animate(rightGesture, 0, { type: "spring", stiffness: 280, damping: 20 })
        .finished,
    ]);
    playCosmetic(
      animate(jumpY, 0, { type: "spring", stiffness: 320, damping: 18 }),
    );
    playCosmetic(
      animate(scale, 1, { type: "spring", stiffness: 300, damping: 20 }),
    );
    setRobotExpression("happy", "release", 800);
  }, [
    jumpY,
    leftGesture,
    playCosmetic,
    rightGesture,
    scale,
    setRobotExpression,
  ]);

  const springReturnToBounds = useCallback(async () => {
    refreshViewportSize();
    setIdleState(false);
    isTrackMovingRef.current = true;
    const target = clampToRoamBoundsOutsideCard(x.get(), y.get());

    await Promise.all([
      awaitAnimationControl(
        animate(x, target.x, {
          type: "spring",
          stiffness: 280,
          damping: 26,
        }),
        roamCancelsRef.current,
      ),
      awaitAnimationControl(
        animate(y, target.y, {
          type: "spring",
          stiffness: 280,
          damping: 26,
        }),
        roamCancelsRef.current,
      ),
    ]);

    clampRobotToRoamBounds();
    isTrackMovingRef.current = false;
    setIdleState(true);
  }, [
    clampRobotToRoamBounds,
    clampToRoamBoundsOutsideCard,
    refreshViewportSize,
    setIdleState,
    x,
    y,
  ]);

  const finishPointerRelease = useCallback(
    async (isTap: boolean) => {
      if (releaseHandledRef.current || modeRef.current !== "held") return;
      releaseHandledRef.current = true;
      if (windowPointerUpRef.current) {
        window.removeEventListener("pointerup", windowPointerUpRef.current);
        windowPointerUpRef.current = null;
      }
      const ptr = pointerRef.current;
      if (ptr?.target) {
        try {
          ptr.target.releasePointerCapture(ptr.id);
        } catch {
          /* noop */
        }
      }
      pointerRef.current = null;
      suppressHoverPauseRef.current = true;

      clearExpressionSource("hold");
      runReleaseReaction();
      if (isTap) runTapReaction();

      const delayMs = Number.isFinite(stayAfterRelease)
        ? stayAfterRelease * 1000
        : 0;
      if (delayMs > 0) {
        const id = runIdRef.current;
        await sleep(delayMs, () => runIdRef.current !== id);
      }

      setMode("returning");
      await springReturnToBounds();
      setMode("roaming");
      startRoamingRef.current();
    },
    [
      clearExpressionSource,
      runReleaseReaction,
      runTapReaction,
      setMode,
      springReturnToBounds,
      stayAfterRelease,
    ],
  );

  const startRoaming = useCallback(() => {
    if (reduceMotion || !interactions.roam) return;
    touchActivity();
    runIdRef.current += 1;
    const id = runIdRef.current;
    stopRoamLoopAnimations();

    void (async () => {
      refreshViewportSize();
      while (cardSizeRef.current.width < 8 && id === runIdRef.current) {
        touchActivity();
        syncLayerLayout();
        await sleep(80, () => id !== runIdRef.current);
      }
      if (id !== runIdRef.current) return;

      setIdleState(true);
      const startPos = pickBiasedRoamTarget();
      x.set(startPos.x);
      y.set(startPos.y);
      clampRobotToRoamBounds();

      while (id === runIdRef.current) {
        touchActivity();
        if (modeRef.current !== "roaming") {
          await sleep(80, () => id !== runIdRef.current);
          continue;
        }

        await waitUntilActive(isActive, () => id !== runIdRef.current);
        if (id !== runIdRef.current) return;

        if (pauseOnHover && isHoveringRef.current && !suppressHoverPauseRef.current) {
          await sleep(80, () => id !== runIdRef.current);
          continue;
        }

        refreshViewportSize();
        const target = pickBiasedRoamTarget();
        const fromX = x.get();
        const fromY = y.get();
        const shortHop = Math.random() < 0.35;
        let hopFrac = shortHop
          ? randomBetween(0.04, 0.12)
          : randomBetween(0.15, 0.55);
        if (!shortHop && Math.random() < 0.45) {
          hopFrac = 1;
        }
        const dest = clampToRoamBoundsOutsideCard(
          fromX + (target.x - fromX) * hopFrac,
          fromY + (target.y - fromY) * hopFrac,
        );
        const distance = Math.hypot(dest.x - fromX, dest.y - fromY);
        const speedMul = randomBetween(0.6, 1.6);
        const duration = clamp(
          distance / Math.max(speed * speedMul, 1),
          0.8,
          8,
        );
        const ease =
          ROAM_EASINGS[Math.floor(Math.random() * ROAM_EASINGS.length)] ??
          "easeInOut";

        isTrackMovingRef.current = true;
        setIdleState(false);

        await Promise.all([
          awaitAnimationControl(
            animate(x, dest.x, { duration, ease }),
            roamCancelsRef.current,
          ),
          awaitAnimationControl(
            animate(y, dest.y, { duration, ease }),
            roamCancelsRef.current,
          ),
        ]);
        if (id !== runIdRef.current) return;

        clampRobotToRoamBounds();
        isTrackMovingRef.current = false;
        touchActivity();
        await waitUntilActive(isActive, () => id !== runIdRef.current);
        if (id !== runIdRef.current) return;
        setIdleState(true);
        updateFacingWhenPaused();

        const pauseMs =
          randomBetween(pauseRange[0], pauseRange[1]) * 1000;
        void runLookAroundDuringPause(id, pauseMs);
        await sleep(pauseMs, () => id !== runIdRef.current);
        if (id !== runIdRef.current) return;

        if (
          interactions.teleport &&
          Math.random() < teleportChance &&
          modeRef.current === "roaming"
        ) {
          setIdleState(false);
          await Promise.all([
            awaitAnimationControl(
              animate(scale, 0, { duration: 0.25, ease: "easeIn" }),
              roamCancelsRef.current,
            ),
            awaitAnimationControl(
              animate(opacity, 0, { duration: 0.25, ease: "easeIn" }),
              roamCancelsRef.current,
            ),
          ]);
          if (id !== runIdRef.current) return;
          const { w: vw, h: vh } = viewportSizeRef.current;
          const minTeleport = Math.hypot(vw, vh) * TELEPORT_MIN_FRAC;
          const curX = x.get();
          const curY = y.get();
          let next = pickBiasedRoamTarget();
          for (let i = 0; i < 24; i += 1) {
            const d = Math.hypot(next.x - curX, next.y - curY);
            if (d >= minTeleport) break;
            next = pickBiasedRoamTarget();
          }
          const tele = clampToRoamBoundsOutsideCard(next.x, next.y);
          x.set(tele.x);
          y.set(tele.y);
          facingRef.current = Math.random() < 0.5 ? 1 : -1;
          yaw.set(facingRef.current === 1 ? 0 : 180);
          playCosmetic(
            animate(scale, 1, {
              type: "spring",
              stiffness: 260,
              damping: 18,
            }),
          );
          playCosmetic(
            animate(opacity, 1, {
              type: "spring",
              stiffness: 260,
              damping: 18,
            }),
          );
          setRobotExpression("surprised", "teleport", 500);
          setIdleState(true);
          touchActivity();
        }
      }
    })();
  }, [
    clampRobotToRoamBounds,
    clampToRoamBoundsOutsideCard,
    interactions.roam,
    interactions.teleport,
    isActive,
    opacity,
    pauseOnHover,
    pauseRange,
    pickBiasedRoamTarget,
    playCosmetic,
    reduceMotion,
    refreshViewportSize,
    runLookAroundDuringPause,
    scale,
    setIdleState,
    setRobotExpression,
    speed,
    stopRoamLoopAnimations,
    syncLayerLayout,
    teleportChance,
    touchActivity,
    updateFacingWhenPaused,
    x,
    y,
    yaw,
  ]);

  startRoamingRef.current = startRoaming;

  useEffect(() => {
    const unsubX = x.on("change", enforceOutsideCardWhileRoaming);
    const unsubY = y.on("change", enforceOutsideCardWhileRoaming);
    return () => {
      unsubX();
      unsubY();
    };
  }, [enforceOutsideCardWhileRoaming, x, y]);

  useEffect(() => {
    const onVisibility = () => {
      tabVisibleRef.current = document.visibilityState === "visible";
      if (tabVisibleRef.current) startRoaming();
      else stopRoamLoopAnimations();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [startRoaming, stopRoamLoopAnimations]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        sectionInViewRef.current = entry?.isIntersecting ?? false;
        if (sectionInViewRef.current) startRoaming();
        else stopRoamLoopAnimations();
      },
      { threshold: 0.05, rootMargin: "48px 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef, startRoaming, stopRoamLoopAnimations]);

  useEffect(() => {
    if (reduceMotion) return;
    startRoaming();
    const watchdog = window.setInterval(() => {
      if (modeRef.current !== "roaming") return;
      if (!tabVisibleRef.current || !sectionInViewRef.current) return;
      if (Date.now() - lastActivityAtRef.current > 15000) {
        startRoaming();
      }
    }, 1000);
    return () => {
      window.clearInterval(watchdog);
      runIdRef.current += 1;
      stopRoamLoopAnimations();
      clearReactionTimer();
      window.clearTimeout(exprTimerRef.current);
      stopCosmeticAnimations();
    };
  }, [
    clearReactionTimer,
    reduceMotion,
    startRoaming,
    stopCosmeticAnimations,
    stopRoamLoopAnimations,
  ]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    const robot = robotMeasureRef.current;
    if (!card) return;
    const sync = () => {
      syncLayerLayout();
      measureRobot();
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(card);
    observer.observe(document.body);
    if (robot) observer.observe(robot);
    const onViewportChange = () => {
      refreshViewportSize();
      sync();
    };
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("orientationchange", onViewportChange);
    const onScroll = () => {
      const c = cardRef.current;
      if (!c) return;
      const r = c.getBoundingClientRect();
      cardViewportRef.current = {
        left: r.left,
        top: r.top,
        width: r.width,
        height: r.height,
      };
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("load", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("orientationchange", onViewportChange);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", sync);
    };
  }, [cardRef, measureRobot, mounted, refreshViewportSize, syncLayerLayout]);

  useEffect(() => {
    if (!mounted) return;
    const el = robotWrapperRef.current;
    if (!el) return;
    auditRobotClippingAncestors(el);
  }, [mounted]);

  useEffect(() => {
    if (reduceMotion) return;
    const bob = animate(bobY, [-4, 4, -4], {
      duration: 2,
      ease: "easeInOut",
      repeat: Infinity,
    });
    return () => bob.stop();
  }, [bobY, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;
    let raf = 0;
    const onVelocity = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        updateFacingFromVelocity();
        if (
          !enableEyeTracking ||
          modeRef.current === "held" ||
          isHoveringRef.current
        ) {
          return;
        }
        if (!isTrackMovingRef.current) return;
        const vx = svx.get();
        const vy = svy.get();
        const v = Math.hypot(vx, vy);
        if (v < 8) return;
        const t = performance.now();
        if (t - lastLookAheadAtRef.current < 120) return;
        lastLookAheadAtRef.current = t;
        animateLook(
          clamp((vx / 120) * LOOK_X_MAX, -LOOK_X_MAX, LOOK_X_MAX),
          clamp((vy / 120) * LOOK_Y_MAX, -LOOK_Y_MAX, LOOK_Y_MAX),
        );
      });
    };
    const unsubX = svx.on("change", onVelocity);
    const unsubY = svy.on("change", onVelocity);
    return () => {
      unsubX();
      unsubY();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [
    animateLook,
    enableEyeTracking,
    reduceMotion,
    svx,
    svy,
    updateFacingFromVelocity,
  ]);

  useEffect(() => {
    if (!enableEyeTracking || reduceMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    let raf = 0;
    const onMove = (event: MouseEvent) => {
      const now = Date.now();
      lastMouseMoveRef.current = now;
      pointerClientRef.current = {
        x: event.clientX,
        y: event.clientY,
        t: now,
      };
      if (exprSourcesRef.current.has("sleepy")) {
        clearExpressionSource("sleepy");
        setRobotExpression("surprised", "wake", 300);
      }
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const { left, top, width: rectW } = cardViewportRef.current;
        if (rectW < 1) return;
        const { width: rw, height: rh } = robotSizeRef.current;
        const cx = x.get() + rw / 2 - left;
        const cy = y.get() + rh / 2 - top;
        const mx = event.clientX - left;
        const my = event.clientY - top;
        const dx = mx - cx;
        const dy = my - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < POINTER_NEAR_PX) {
          pointerNearAtRef.current = now;
        }

        if (modeRef.current === "held" || isHoveringRef.current) {
          lookFromCardDelta(dx, dy);
          return;
        }

        if (
          now - pointerNearAtRef.current < POINTER_NEAR_MS &&
          !isTrackMovingRef.current
        ) {
          lookFromCardDelta(dx, dy);
        }
      });
    };

    section.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      section.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [
    clearExpressionSource,
    enableEyeTracking,
    lookFromCardDelta,
    reduceMotion,
    sectionRef,
    setRobotExpression,
    x,
    y,
  ]);

  useEffect(() => {
    if (!enableExpressions || reduceMotion) return;
    const id = window.setInterval(() => {
      if (
        Date.now() - lastMouseMoveRef.current > 8000 &&
        !exprSourcesRef.current.has("sleepy")
      ) {
        setRobotExpression("sleepy", "sleepy");
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [enableExpressions, reduceMotion, setRobotExpression]);

  useEffect(() => {
    if (!enableExpressions) return;
    const onLove = () => setRobotExpression("love", "love", 2500);
    window.addEventListener("robot:love", onLove);
    return () => window.removeEventListener("robot:love", onLove);
  }, [enableExpressions, setRobotExpression]);

  useEffect(() => {
    if (!enableExpressions || !enableEyeTracking) return;
    const section = sectionRef.current;
    if (!section) return;

    const onFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (!target.matches("input, textarea, select")) return;
      setRobotExpression("focus", "focus");
      const fieldRect = target.getBoundingClientRect();
      const { width: rw, height: rh } = robotSizeRef.current;
      const rcx = x.get() + rw / 2;
      const rcy = y.get() + rh / 2;
      const fx = fieldRect.left + fieldRect.width / 2;
      const fy = fieldRect.top + fieldRect.height / 2;
      lookFromCardDelta(fx - rcx, fy - rcy);
    };

    const onFocusOut = () => clearExpressionSource("focus");

    section.addEventListener("focusin", onFocusIn);
    section.addEventListener("focusout", onFocusOut);
    return () => {
      section.removeEventListener("focusin", onFocusIn);
      section.removeEventListener("focusout", onFocusOut);
    };
  }, [
    enableExpressions,
    enableEyeTracking,
    clearExpressionSource,
    lookFromCardDelta,
    sectionRef,
    setRobotExpression,
    x,
    y,
  ]);

  const onRobotPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    lastMouseMoveRef.current = Date.now();
    clearExpressionSource("sleepy");
    refreshViewportSize();
    const target = event.currentTarget;
    releaseHandledRef.current = false;
    runIdRef.current += 1;
    stopRoamLoopAnimations();
    target.setPointerCapture(event.pointerId);
    pointerRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      startTime: performance.now(),
      grabOffsetX: event.clientX - x.get(),
      grabOffsetY: event.clientY - y.get(),
      target,
    };
    setMode("held");
    runHoldReaction();

    const onWindowUp = (up: PointerEvent) => {
      if (!pointerRef.current) return;
      const moved = Math.hypot(
        up.clientX - pointerRef.current.startX,
        up.clientY - pointerRef.current.startY,
      );
      const elapsed = performance.now() - pointerRef.current.startTime;
      const isTap =
        interactions.click && moved < CLICK_MOVE_PX && elapsed < CLICK_MS;
      void finishPointerRelease(isTap);
    };
    windowPointerUpRef.current = onWindowUp;
    window.addEventListener("pointerup", onWindowUp);
  };

  const onRobotPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (modeRef.current !== "held" || !pointerRef.current) return;
    if (pointerRef.current.id !== event.pointerId) return;
    const { width: rw, height: rh } = robotSizeRef.current;
    const { w: vw, h: vh } = viewportSizeRef.current;
    const minX = ROAM_MARGIN;
    const maxX = vw - rw - ROAM_MARGIN;
    const minY = ROAM_MARGIN;
    const maxY = vh - rh - ROAM_MARGIN;
    const nx = clamp(
      event.clientX - pointerRef.current.grabOffsetX,
      minX,
      maxX,
    );
    const ny = clamp(
      event.clientY - pointerRef.current.grabOffsetY,
      minY,
      maxY,
    );
    x.set(nx);
    y.set(ny);
    pointerRef.current.lastX = event.clientX;
    pointerRef.current.lastY = event.clientY;
    pointerClientRef.current = {
      x: event.clientX,
      y: event.clientY,
      t: Date.now(),
    };
    const { left, top } = cardViewportRef.current;
    lookFromCardDelta(
      event.clientX - left - (x.get() + rw / 2),
      event.clientY - top - (y.get() + rh / 2),
    );
    updateBubblePlacement();
  };

  const onRobotPointerRelease = (event: React.PointerEvent<HTMLDivElement>) => {
    const ptr = pointerRef.current;
    if (!ptr || ptr.id !== event.pointerId) return;
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      /* already released */
    }
    const moved = Math.hypot(
      event.clientX - ptr.startX,
      event.clientY - ptr.startY,
    );
    const elapsed = performance.now() - ptr.startTime;
    const isTap =
      interactions.click && moved < CLICK_MOVE_PX && elapsed < CLICK_MS;
    void finishPointerRelease(isTap);
  };

  const onRobotLostPointerCapture = () => {
    if (modeRef.current !== "held" || releaseHandledRef.current) return;
    const ptr = pointerRef.current;
    if (!ptr) return;
    const moved = Math.hypot(ptr.lastX - ptr.startX, ptr.lastY - ptr.startY);
    const elapsed = performance.now() - ptr.startTime;
    const isTap =
      interactions.click && moved < CLICK_MOVE_PX && elapsed < CLICK_MS;
    void finishPointerRelease(isTap);
  };

  const onRobotPointerEnter = () => {
    if (!interactions.hover || modeRef.current === "held") return;
    lastMouseMoveRef.current = Date.now();
    clearExpressionSource("sleepy");
    isHoveringRef.current = true;
    setRobotExpression("surprised", "hover");
    playCosmetic(
      animate(scale, 1.08, {
        type: "spring",
        stiffness: 320,
        damping: 20,
      }),
    );
    if (enableArms) {
      playCosmetic(
        animate(rightGesture, [0, -25, 10, -25, 10, 0], {
          duration: 0.8,
          ease: "easeInOut",
        }),
      );
    }
  };

  const onRobotPointerLeave = () => {
    if (modeRef.current === "held") return;
    isHoveringRef.current = false;
    suppressHoverPauseRef.current = false;
    clearExpressionSource("hover");
    playCosmetic(
      animate(scale, 1, {
        type: "spring",
        stiffness: 280,
        damping: 22,
      }),
    );
  };

  const mascot = (
    <ContactRobotMascot
      measureRef={robotMeasureRef}
      expression={expression}
      lookX={lookX}
      lookY={lookY}
      positionX={x}
      leftGesture={leftGesture}
      rightGesture={rightGesture}
      enableEyeTracking={enableEyeTracking && !reduceMotion}
      enableExpressions={enableExpressions && !reduceMotion}
      enableArms={enableArms && !reduceMotion}
      swingPausedRef={swingPausedRef}
      talking={talking}
    />
  );

  const mascotScaled = (
    <div
      className="relative overflow-visible"
      style={{ width: robotDisplayPx, height: robotDisplayPx }}
    >
      <div
        style={{
          width: MASCOT_ART_PX,
          height: MASCOT_ART_PX,
          transform: `scale(${robotDisplayPx / MASCOT_ART_PX})`,
          transformOrigin: "top left",
        }}
      >
        {mascot}
      </div>
    </div>
  );

  const bubble = (
    <motion.div
      ref={bubbleElRef}
      className={cn(
        "pointer-events-none absolute left-1/2 z-20 w-max max-w-[200px] -translate-x-1/2 rounded-xl bg-[#222e48] px-3 py-2 text-center text-sm leading-snug text-white shadow-lg",
        "data-[placement=below]:top-[calc(100%+10px)] data-[placement=above]:bottom-[calc(100%+10px)]",
      )}
      style={{ opacity: bubbleOpacity, scale: bubbleScale }}
      data-placement="above"
    />
  );

  const showDebug =
    debug && process.env.NODE_ENV !== "production" && debugGeom;

  const robotWrapper = (
    <motion.div
      ref={robotWrapperRef}
      data-robot=""
      className="pointer-events-auto absolute top-0 left-0 cursor-grab touch-none active:cursor-grabbing [touch-action:none] will-change-transform"
      style={{
        x,
        y,
        scale,
        scaleX,
        scaleY,
        opacity,
      }}
      onPointerDown={onRobotPointerDown}
      onPointerMove={onRobotPointerMove}
      onPointerUp={onRobotPointerRelease}
      onPointerCancel={onRobotPointerRelease}
      onLostPointerCapture={onRobotLostPointerCapture}
      onPointerEnter={onRobotPointerEnter}
      onPointerLeave={onRobotPointerLeave}
      aria-hidden
      tabIndex={-1}
    >
      <motion.div
        className="pointer-events-none will-change-transform"
        style={{ y: bobY }}
      >
        <motion.div style={{ y: jumpY }} className="relative">
          {bubble}
          <motion.div style={{ rotateZ, rotateX: nodX }}>
            <motion.div style={{ rotateY: yaw, transformPerspective: 700 }}>
              {mascotScaled}
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );

  const layerStyle: CSSProperties = {
    position: "fixed",
    inset: 0,
    pointerEvents: "none",
    zIndex: 30,
    overflow: "visible",
  };

  const layerInner = reduceMotion ? (
    <motion.div
      ref={robotWrapperRef}
      data-robot=""
      className="pointer-events-auto absolute top-0 left-0 cursor-pointer"
      style={{ x, y }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        const ptr = {
          startX: e.clientX,
          startY: e.clientY,
          startTime: performance.now(),
        };
        const onUp = (up: PointerEvent) => {
          const moved = Math.hypot(up.clientX - ptr.startX, up.clientY - ptr.startY);
          const elapsed = performance.now() - ptr.startTime;
          if (
            interactions.click &&
            moved < CLICK_MOVE_PX &&
            elapsed < CLICK_MS
          ) {
            runTapReaction();
          }
          window.removeEventListener("pointerup", onUp);
        };
        window.addEventListener("pointerup", onUp);
      }}
      aria-hidden
      tabIndex={-1}
    >
      <div className="relative">
        {bubble}
        {mascotScaled}
      </div>
    </motion.div>
  ) : (
    <>
      {showDebug && debugGeom ? (
        <div
          className="pointer-events-none absolute overflow-visible"
          style={{
            left: layerBox.left,
            top: layerBox.top,
            width: layerBox.width,
            height: layerBox.height,
          }}
        >
          <TrackDebugOverlay
            geom={debugGeom}
            cardWidth={debugCardSize.width}
            cardHeight={debugCardSize.height}
          />
        </div>
      ) : null}
      {robotWrapper}
    </>
  );

  if (!mounted) return null;

  return createPortal(
    <div
      ref={layerRef}
      className={cn("overflow-visible", className)}
      style={layerStyle}
      aria-hidden
    >
      {layerInner}
    </div>,
    document.body,
  );
}