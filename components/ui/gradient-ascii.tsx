"use client";

import { useCallback, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type GradientASCIIProps = {
  className?: string;
  characters?: string;
  cellSize?: number;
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

export const HERO_ASCII_PROPS = {
  characters: " =+xX0S8#@",
  cellSize: 18,
  density: 0.8,
  glyphOpacity: 0.4,
  glow: 0.15,
  flicker: 0.08,
  flow: 0.28,
  speed: 0.4,
  mouseInteraction: true,
  scrambleRadius: 0.1,
  intro: true,
} as const;

export function GradientASCII({
  className,
  characters = HERO_ASCII_PROPS.characters,
  cellSize = HERO_ASCII_PROPS.cellSize,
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
      const cell = cellSize;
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
          const hash = hash2(col, row, t * 0.18);
          if (hash > density) continue;
          let charIdx = Math.floor(
            hash2(col + 7, row + 3, t * 0.35) * characters.length,
          );
          let alpha =
            glyphOpacity *
            introRef.current *
            (0.3 + (1 - ny) * 0.85) *
            (1 + (hash2(col, row, t * 0.85) - 0.5) * flicker);
          if (mouseInteraction && mouseRef.current.active) {
            const dist = Math.hypot(x - mx, wrapY - my);
            if (dist < scramblePx) {
              const influence = 1 - dist / scramblePx;
              charIdx = Math.floor(
                hash2(col, row, t * 8 + influence * 10) * characters.length,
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
    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [loop]);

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
        const rect = containerRef.current?.getBoundingClientRect();
        if (!canvas || !rect) return;
        const dpr = canvas.width / rect.width;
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