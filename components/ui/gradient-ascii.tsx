"use client";

import { useCallback, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type GradientASCIIProps = {
  className?: string;
  characters?: string;
  cellSize?: number;
  /** Smaller grid on wide viewports (hero scales 1920px layout — uses window width, not container). */
  cellSizeWide?: number;
  wideMinWidth?: number;
  density?: number;
  glyphOpacity?: number;
  glow?: number;
  flicker?: number;
  flow?: number;
  speed?: number;
  mouseInteraction?: boolean;
  scrambleRadius?: number;
  intro?: boolean;
  paused?: boolean;
};

type Wave = { x: number; y: number; start: number };

function hash2(x: number, y: number, seed: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed) * 43758.5453;
  return n - Math.floor(n);
}

/** Re-rolls only every (1 / rate) units of t, staggered per cell */
function steppedHash(col: number, row: number, t: number, rate: number, seed: number) {
  const phase = hash2(col, row, 91.7);
  const step = Math.floor(t * rate + phase);
  return hash2(col + seed, row + seed * 0.5, step * 13.37);
}

const CHAR_SWAP_RATE = 0.45;
const DENSITY_RATE = 0.15;

export const HERO_ASCII_PROPS = {
  characters: " =+xX0S8#@",
  cellSize: 18,
  cellSizeWide: 14,
  wideMinWidth: 1400,
  density: 0.8,
  glyphOpacity: 0.3,
  glow: 0.15,
  flicker: 0.08,
  flow: 0.28,
  speed: 1.2,
  mouseInteraction: true,
  scrambleRadius: 0.1,
  intro: true,
} as const;

export function GradientASCII({
  className,
  characters = HERO_ASCII_PROPS.characters,
  cellSize = HERO_ASCII_PROPS.cellSize,
  cellSizeWide = HERO_ASCII_PROPS.cellSizeWide,
  wideMinWidth = HERO_ASCII_PROPS.wideMinWidth,
  density = HERO_ASCII_PROPS.density,
  glyphOpacity = HERO_ASCII_PROPS.glyphOpacity,
  glow = HERO_ASCII_PROPS.glow,
  flicker = HERO_ASCII_PROPS.flicker,
  flow = HERO_ASCII_PROPS.flow,
  speed = HERO_ASCII_PROPS.speed,
  mouseInteraction = HERO_ASCII_PROPS.mouseInteraction,
  scrambleRadius = HERO_ASCII_PROPS.scrambleRadius,
  intro = HERO_ASCII_PROPS.intro,
  paused = false,
}: GradientASCIIProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5, active: false });
  const wavesRef = useRef<Wave[]>([]);
  const introRef = useRef(intro ? 0 : 1);
  const useWideCellRef = useRef(false);

  const draw = useCallback(
    (time: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d", { alpha: true });
      if (!ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      const t = (time / 1000) * speed;
      ctx.clearRect(0, 0, w, h);
      const cell =
        useWideCellRef.current && cellSizeWide != null ? cellSizeWide : cellSize;
      const cols = Math.ceil(w / cell) + 2;
      const rows = Math.ceil(h / cell) + 2;
      ctx.font = `${cell * 0.95}px ui-monospace, Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const mx = mouseRef.current.x * w;
      const my = mouseRef.current.y * h;
      const scramblePx = scrambleRadius * Math.min(w, h);
      const flowOffset = t * flow * 12;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * cell + ((row % 2) * cell) / 2;
          const wrapY = ((row * cell + flowOffset) % h + h) % h;
          const ny = wrapY / h;
          if (ny > 0.72) continue;
          if (steppedHash(col, row, t, DENSITY_RATE, 1) > density) continue;
          let charIdx = Math.floor(
            steppedHash(col, row, t, CHAR_SWAP_RATE, 7) * characters.length,
          );
          let alpha =
            glyphOpacity *
            introRef.current *
            (0.3 + (1 - ny) * 0.85) *
            (1 +
              Math.sin(t * 1.5 + hash2(col, row, 5.5) * Math.PI * 2) *
                0.5 *
                flicker);
          if (mouseInteraction && mouseRef.current.active) {
            const dist = Math.hypot(x - mx, wrapY - my);
            if (dist < scramblePx) {
              const influence = 1 - dist / scramblePx;
              charIdx = Math.floor(
                steppedHash(col, row, t, 6, 3) * characters.length,
              );
              alpha = Math.min(1, alpha + influence * 0.4);
            }
          }
          for (const wave of wavesRef.current) {
            const age = (time - wave.start) / 1000;
            if (age > 2.5) continue;
            const dist = Math.hypot(x - wave.x, wrapY - wave.y);
            const radius = age * Math.min(w, h) * 0.45;
            const band = Math.abs(dist - radius);
            if (band < 40) {
              alpha = Math.min(1, alpha + (1 - band / 40) * (1 - age / 2.5) * 0.5);
            }
          }
          if (alpha < 0.02) continue;
          ctx.shadowColor = `rgba(165,216,255,${glow * alpha})`;
          ctx.shadowBlur = glow * 40;
          ctx.fillStyle = `rgba(220,240,255,${Math.min(1, alpha)})`;
          ctx.globalAlpha = alpha;
          ctx.fillText(characters[charIdx] ?? " ", x, wrapY);
          ctx.shadowBlur = 0;
        }
      }
      ctx.globalAlpha = 1;
    },
    [
      cellSize,
      cellSizeWide,
      characters,
      density,
      flicker,
      flow,
      glyphOpacity,
      glow,
      mouseInteraction,
      scrambleRadius,
      speed,
    ],
  );

  const loop = useCallback(
    (time: number) => {
      if (intro && introRef.current < 1) {
        introRef.current = Math.min(1, introRef.current + 0.006);
      }
      if (!paused) draw(time);
      wavesRef.current = wavesRef.current.filter((w) => time - w.start < 2500);
      rafRef.current = requestAnimationFrame(loop);
    },
    [draw, intro, paused],
  );

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const mq = window.matchMedia(`(min-width: ${wideMinWidth}px)`);
    const syncWideCell = () => {
      useWideCellRef.current = cellSizeWide != null && mq.matches;
    };
    syncWideCell();
    mq.addEventListener("change", syncWideCell);

    const resize = (entry?: ResizeObserverEntry) => {
      const cssW =
        entry?.contentRect.width ??
        container.clientWidth ??
        container.getBoundingClientRect().width;
      const cssH =
        entry?.contentRect.height ??
        container.clientHeight ??
        container.getBoundingClientRect().height;
      if (cssW <= 0 || cssH <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(cssW * dpr));
      canvas.height = Math.max(1, Math.floor(cssH * dpr));
      canvas.style.width = "";
      canvas.style.height = "";
    };
    resize();
    const ro = new ResizeObserver((entries) => resize(entries[0]));
    ro.observe(container);
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      mq.removeEventListener("change", syncWideCell);
      ro.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [cellSizeWide, loop, wideMinWidth]);

  return (
    <div
      ref={containerRef}
      className={cn("gradient-ascii-container", className)}
      onPointerMove={(e) => {
        if (!mouseInteraction) return;
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        mouseRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
          active: true,
        };
      }}
      onPointerLeave={() => {
        mouseRef.current.active = false;
      }}
      onPointerDown={(e) => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        const rect = container?.getBoundingClientRect();
        if (!canvas || !container || !rect) return;
        const cssW = container.clientWidth || rect.width;
        const dpr = cssW > 0 ? canvas.width / cssW : 1;
        wavesRef.current.push({
          x: (e.clientX - rect.left) * dpr,
          y: (e.clientY - rect.top) * dpr,
          start: performance.now(),
        });
      }}
    >
      <canvas ref={canvasRef} className="gradient-ascii-canvas" aria-hidden />
    </div>
  );
}