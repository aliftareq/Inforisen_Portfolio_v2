"use client";

import { Building2, User } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { memo, useEffect, useId, useMemo, useRef, useState } from "react";

import { contactPageData } from "@/data/contact/page";
import type { ContactMapOffice } from "@/types/contact/page";

const MAP_W = 1378;
const MAP_H = 707;
const BD_ZOOM = 3.35;
const CARD_W = 168;
const CARD_BODY_H = 56;
const POINTER_H = 8;
const CARD_GAP = 8;
const CARD_H = CARD_BODY_H + POINTER_H;
const easeOut = [0.22, 1, 0.36, 1] as const;

type Camera = {
  scale: number;
  x: number;
  y: number;
};

type MapAssets = {
  landMarkup: string;
  paths: Record<ContactMapOffice["id"], string>;
};

type CardLayout = {
  shift: number;
  pointerLeft: number;
  left: number;
  lift: number;
};

function cameraOn(anchor: { x: number; y: number }, scale: number): Camera {
  return {
    scale,
    x: MAP_W / 2 - anchor.x * scale,
    y: MAP_H / 2 - anchor.y * scale,
  };
}

const FULL_CAMERA: Camera = { scale: 1, x: 0, y: 0 };

function cameraTransform(camera: Camera) {
  return `translate(${camera.x} ${camera.y}) scale(${camera.scale})`;
}

function cubicBezier(t: number, p1x: number, p1y: number, p2x: number, p2y: number) {
  let guess = t;
  for (let i = 0; i < 6; i += 1) {
    const x =
      3 * (1 - guess) * (1 - guess) * guess * p1x +
      3 * (1 - guess) * guess * guess * p2x +
      guess * guess * guess;
    const dx =
      3 * (1 - guess) * (1 - guess) * p1x +
      6 * (1 - guess) * guess * (p2x - p1x) +
      3 * guess * guess * (1 - p2x);
    if (Math.abs(dx) < 1e-6) break;
    guess -= (x - t) / dx;
    guess = Math.min(1, Math.max(0, guess));
  }
  return (
    3 * (1 - guess) * (1 - guess) * guess * p1y +
    3 * (1 - guess) * guess * guess * p2y +
    guess * guess * guess
  );
}

function lerpCamera(from: Camera, to: Camera, t: number): Camera {
  return {
    scale: from.scale + (to.scale - from.scale) * t,
    x: from.x + (to.x - from.x) * t,
    y: from.y + (to.y - from.y) * t,
  };
}

function cardWidthFor(svgWidth: number) {
  const fitted = Math.floor((svgWidth - CARD_GAP * 3) / 2);
  return Math.max(128, Math.min(CARD_W, fitted));
}

function OfficeFlag({ id }: { id: ContactMapOffice["id"] }) {
  if (id === "bangladesh") {
    return (
      <svg viewBox="0 0 20 14" className="h-3.5 w-5 shrink-0 rounded-[2px]" aria-hidden>
        <rect width="20" height="14" fill="#006A4D" />
        <circle cx="9" cy="7" r="3.4" fill="#F42A41" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 20 14" className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[2px]" aria-hidden>
      <rect width="20" height="14" fill="#151515" />
      <rect y="4.67" width="20" height="4.67" fill="#F93939" />
      <rect y="9.33" width="20" height="4.67" fill="#FFDA2C" />
    </svg>
  );
}

function OfficeCard({
  office,
  pointerLeft,
  width,
}: {
  office: ContactMapOffice;
  pointerLeft: number;
  width: number;
}) {
  const compact = width < 150;

  return (
    <div
      className="relative rounded-2xl bg-white shadow-[0_10px_28px_rgba(16,24,40,0.12)]"
      style={{
        width,
        height: CARD_BODY_H,
        padding: compact ? "8px 8px 9px" : "10px 12px",
      }}
    >
      <div className="flex items-center gap-2">
        <OfficeFlag id={office.id} />
        <p
          className={`leading-none font-medium whitespace-nowrap text-[#101828] ${compact ? "text-[12px]" : "text-[13px]"}`}
        >
          {office.name}
        </p>
      </div>
      <div
        className={`mt-2 flex items-center whitespace-nowrap text-[#475467] ${compact ? "gap-2 text-[11px]" : "gap-3 text-[12px]"} leading-none`}
      >
        <span className="inline-flex items-center gap-1">
          <Building2 className="size-3.5" aria-hidden />
          {office.companies}
        </span>
        <span className="inline-flex items-center gap-1">
          <User className="size-3.5" aria-hidden />
          {office.people}
        </span>
      </div>
      <span
        className="absolute top-full h-0 w-0 -translate-x-1/2 border-x-[7px] border-t-[8px] border-x-transparent border-t-white"
        style={{ left: pointerLeft }}
        aria-hidden
      />
    </div>
  );
}

const LandLayer = memo(function LandLayer({ markup }: { markup: string }) {
  return (
    <g
      fill="#FFFFFF"
      stroke="#DDE1E8"
      strokeWidth={0.9}
      strokeLinejoin="round"
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
});

function anchorPx(
  anchor: { x: number; y: number },
  camera: Camera,
  svgWidth: number,
) {
  return (camera.x + anchor.x * camera.scale) * (svgWidth / MAP_W);
}

function cardLayout(
  anchor: { x: number; y: number },
  camera: Camera,
  svgWidth: number,
  cardW: number,
  preferredLeft?: number,
): CardLayout {
  const point = anchorPx(anchor, camera, svgWidth);
  const minLeft = CARD_GAP;
  const maxRight = Math.max(minLeft + cardW, svgWidth - CARD_GAP);
  let left = preferredLeft ?? point - cardW / 2;
  if (left < minLeft) left = minLeft;
  if (left + cardW > maxRight) left = maxRight - cardW;
  const pointerLeft = Math.min(cardW - 16, Math.max(16, point - left));
  return {
    shift: left - (point - cardW / 2),
    pointerLeft,
    left,
    lift: 0,
  };
}

function anchorPy(
  anchor: { x: number; y: number },
  camera: Camera,
  svgWidth: number,
) {
  return (camera.y + anchor.y * camera.scale) * (svgWidth / MAP_W);
}

function officeCardLayouts(
  offices: ContactMapOffice[],
  camera: Camera,
  svgWidth: number,
  cardW: number,
) {
  const layouts = new Map<ContactMapOffice["id"], CardLayout>();
  const ordered = [...offices].sort(
    (a, b) => anchorPx(a.anchor, camera, svgWidth) - anchorPx(b.anchor, camera, svgWidth),
  );

  for (const office of ordered) {
    layouts.set(office.id, cardLayout(office.anchor, camera, svgWidth, cardW));
  }

  if (ordered.length === 2) {
    const [leftOffice, rightOffice] = ordered;
    const leftLayout = layouts.get(leftOffice.id);
    const rightLayout = layouts.get(rightOffice.id);
    if (leftLayout && rightLayout && leftLayout.left + cardW + CARD_GAP > rightLayout.left) {
      const upper =
        anchorPy(leftOffice.anchor, camera, svgWidth) <=
        anchorPy(rightOffice.anchor, camera, svgWidth)
          ? leftOffice
          : rightOffice;
      const lower = upper.id === leftOffice.id ? rightOffice : leftOffice;
      const upperAnchorY = anchorPy(upper.anchor, camera, svgWidth);
      const lowerAnchorY = anchorPy(lower.anchor, camera, svgWidth);
      const lift = Math.max(0, lowerAnchorY - (upperAnchorY - CARD_H - CARD_GAP));

      layouts.set(upper.id, cardLayout(upper.anchor, camera, svgWidth, cardW));
      layouts.set(lower.id, {
        ...cardLayout(lower.anchor, camera, svgWidth, cardW),
        lift,
      });

      const upperLayout = layouts.get(upper.id);
      const lowerPoint = anchorPx(lower.anchor, camera, svgWidth);
      const upperPoint = anchorPx(upper.anchor, camera, svgWidth);
      if (upperLayout && lowerPoint >= upperPoint && lowerPoint < upperLayout.left + cardW + 6) {
        layouts.set(
          upper.id,
          cardLayout(upper.anchor, camera, svgWidth, cardW, lowerPoint - 6 - cardW),
        );
      } else if (upperLayout && lowerPoint < upperPoint && lowerPoint > upperLayout.left - 6) {
        layouts.set(
          upper.id,
          cardLayout(upper.anchor, camera, svgWidth, cardW, lowerPoint + 6),
        );
      }
    }
  }

  return layouts;
}

export function ContactMapSection() {
  const { map } = contactPageData;
  const reduceMotion = useReducedMotion();
  const reactId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const bangladesh = map.offices.find((office) => office.id === "bangladesh");
  const germany = map.offices.find((office) => office.id === "germany");
  const startCamera = useMemo(
    () => (bangladesh ? cameraOn(bangladesh.anchor, BD_ZOOM) : FULL_CAMERA),
    [bangladesh],
  );

  const [assets, setAssets] = useState<MapAssets | null>(null);
  const [svgWidth, setSvgWidth] = useState(MAP_W);
  const [inView, setInView] = useState(false);
  const [camera, setCamera] = useState<Camera>(startCamera);
  const [showBangladesh, setShowBangladesh] = useState(false);
  const [showGermany, setShowGermany] = useState(false);
  const [drawLine, setDrawLine] = useState(false);
  const [looping, setLooping] = useState(false);
  const [dot, setDot] = useState<{ x: number; y: number } | null>(null);

  const linePath =
    bangladesh && germany
      ? `M ${bangladesh.anchor.x} ${bangladesh.anchor.y} Q ${(bangladesh.anchor.x + germany.anchor.x) / 2} ${Math.min(bangladesh.anchor.y, germany.anchor.y) - 92} ${germany.anchor.x} ${germany.anchor.y}`
      : "";

  useEffect(() => {
    let cancelled = false;

    fetch(map.imageSrc)
      .then((response) => response.text())
      .then((svgText) => {
        if (cancelled) return;
        const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
        setAssets({
          landMarkup: doc.getElementById("land")?.innerHTML ?? "",
          paths: {
            bangladesh: doc.getElementById("country-bangladesh")?.getAttribute("d") ?? "",
            germany: doc.getElementById("country-germany")?.getAttribute("d") ?? "",
          },
        });
      })
      .catch(() => {
        if (!cancelled) setAssets({ landMarkup: "", paths: { bangladesh: "", germany: "" } });
      });

    return () => {
      cancelled = true;
    };
  }, [map.imageSrc]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const update = () => setSvgWidth(svg.getBoundingClientRect().width || MAP_W);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(svg);
    return () => observer.disconnect();
  }, [assets]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || !assets || !bangladesh) return;

    if (reduceMotion) {
      setCamera(FULL_CAMERA);
      setShowBangladesh(true);
      setShowGermany(true);
      setDrawLine(true);
      setLooping(false);
      return;
    }

    const from = cameraOn(bangladesh.anchor, BD_ZOOM);
    setCamera(from);
    setShowBangladesh(true);
    setShowGermany(false);
    setDrawLine(false);
    setLooping(false);

    let frame = 0;
    const travelTimer = window.setTimeout(() => {
      setDrawLine(true);
      const started = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - started) / 1450);
        const eased = cubicBezier(progress, easeOut[0], easeOut[1], easeOut[2], easeOut[3]);
        setCamera(lerpCamera(from, FULL_CAMERA, eased));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    }, 1200);
    const germanyTimer = window.setTimeout(() => setShowGermany(true), 2700);
    const loopTimer = window.setTimeout(() => setLooping(true), 3300);

    return () => {
      window.clearTimeout(travelTimer);
      window.clearTimeout(germanyTimer);
      window.clearTimeout(loopTimer);
      window.cancelAnimationFrame(frame);
    };
  }, [assets, bangladesh, inView, reduceMotion]);

  useEffect(() => {
    if (!looping || reduceMotion) return;
    const path = lineRef.current;
    if (!path) return;

    let frame = 0;
    let start = 0;
    const duration = 2800;

    const tick = (now: number) => {
      if (!start) start = now;
      const progress = ((now - start) % duration) / duration;
      const point = path.getPointAtLength(path.getTotalLength() * progress);
      setDot({ x: point.x, y: point.y });
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [looping, reduceMotion, drawLine]);

  const unitScale = svgWidth > 0 ? svgWidth / MAP_W : 1;
  const cardScale = 1 / (camera.scale * unitScale);
  const cardW = cardWidthFor(svgWidth);
  const visibleOffices = map.offices.filter((office) =>
    office.id === "bangladesh" ? showBangladesh : showGermany,
  );
  const cardLayouts = officeCardLayouts(visibleOffices, camera, svgWidth, cardW);
  const transform = cameraTransform(camera);
  const clipId = `${reactId}-clip`;

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-x-clip bg-[#F7F7F7] pt-28 pb-10 sm:pt-24 sm:pb-12 lg:pt-16 lg:pb-16"
      aria-label="Global presence map"
    >
      <div className="info_container">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${MAP_W} ${MAP_H}`}
          className="block h-auto w-full max-w-full overflow-visible"
          role="img"
          aria-labelledby={`${reactId}-title`}
        >
          <title id={`${reactId}-title`}>
            Bangladesh and Germany office locations
          </title>
          <defs>
            <clipPath id={clipId}>
              <rect width={MAP_W} height={MAP_H} />
            </clipPath>
          </defs>
          <rect width={MAP_W} height={MAP_H} fill="#F7F7F7" />
          <g clipPath={`url(#${clipId})`}>
            <g transform={transform}>
              {assets ? <LandLayer markup={assets.landMarkup} /> : null}

              {bangladesh && assets?.paths.bangladesh ? (
                <motion.path
                  d={assets.paths.bangladesh}
                  fill={bangladesh.color}
                  initial={false}
                  animate={{ opacity: showBangladesh ? 1 : 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.55 }}
                />
              ) : null}

              {germany && assets?.paths.germany ? (
                <motion.path
                  d={assets.paths.germany}
                  fill={germany.color}
                  initial={false}
                  animate={{ opacity: showGermany ? 1 : 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.55 }}
                />
              ) : null}

              {linePath ? (
                <motion.path
                  ref={lineRef}
                  d={linePath}
                  fill="none"
                  stroke="#1486FF"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  vectorEffect="nonScalingStroke"
                  initial={false}
                  animate={{ pathLength: drawLine ? 1 : 0, opacity: drawLine ? 1 : 0 }}
                  transition={{ duration: reduceMotion ? 0 : 1.35, ease: easeOut }}
                />
              ) : null}

              {looping && !reduceMotion
                ? map.offices.map((office) => (
                    <motion.circle
                      key={`${office.id}-pulse`}
                      cx={office.anchor.x}
                      cy={office.anchor.y}
                      fill="none"
                      stroke={office.color}
                      strokeWidth={1.6}
                      vectorEffect="nonScalingStroke"
                      initial={{ r: 6, opacity: 0.55 }}
                      animate={{ r: [6, 16], opacity: [0.55, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                    />
                  ))
                : null}

              {dot && looping && !reduceMotion ? (
                <circle cx={dot.x} cy={dot.y} r={4.2} fill="#1486FF" />
              ) : null}
            </g>
          </g>

          <g transform={transform}>
            {[...map.offices]
              .sort(
                (a, b) =>
                  (cardLayouts.get(a.id)?.lift ?? 0) - (cardLayouts.get(b.id)?.lift ?? 0),
              )
              .map((office) => {
              const visible =
                office.id === "bangladesh" ? showBangladesh : showGermany;
              const layout =
                cardLayouts.get(office.id) ??
                cardLayout(office.anchor, camera, svgWidth, cardW);
              const pointerX = -cardW / 2 + layout.shift + layout.pointerLeft;
              return (
                <g
                  key={office.id}
                  transform={`translate(${office.anchor.x} ${office.anchor.y}) scale(${cardScale})`}
                >
                  {layout.lift > 0 ? (
                    <motion.line
                      x1={pointerX}
                      y1={-layout.lift}
                      x2={0}
                      y2={0}
                      stroke="#D0D5DD"
                      strokeWidth={2}
                      initial={false}
                      animate={{ opacity: visible ? 1 : 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.42 }}
                    />
                  ) : null}
                  <foreignObject
                    x={-cardW / 2 + layout.shift}
                    y={-(CARD_H + layout.lift)}
                    width={cardW}
                    height={CARD_H}
                    overflow="visible"
                  >
                    <motion.div
                      initial={false}
                      animate={{
                        opacity: visible ? 1 : 0,
                        scale: visible ? 1 : 0.86,
                        y: visible ? 0 : 8,
                      }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { duration: 0.42, ease: easeOut }
                      }
                      style={{ transformOrigin: "50% 100%" }}
                    >
                      <OfficeCard
                        office={office}
                        pointerLeft={layout.pointerLeft}
                        width={cardW}
                      />
                    </motion.div>
                  </foreignObject>
                </g>
              );
            })}
          </g>
        </svg>
        <ul className="sr-only">
          {map.offices.map((office) => (
            <li key={office.id}>
              {office.name}: {office.companies} companies, {office.people} people
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
