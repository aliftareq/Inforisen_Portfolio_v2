"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

import { DropPills, type DropPill } from "@/components/drop-pills";
import { layoutPhonePillHomes } from "@/lib/services/hero-phone-pill-layout";

const DESKTOP_H = 882;
/** Logical stage width — pill offsets in data are tuned to this band (see hero-pill-layout). */
const DESKTOP_MIN_W = 1040;

export function HeroPillStage({ pills, active }: { pills: DropPill[]; active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let stage = null;
  if (size && size.w > 0 && size.h > 0) {
    const isNarrow = size.w < 1024;
    const scaleX = size.w / DESKTOP_MIN_W;
    const scaleY = size.h / DESKTOP_H;
    const scale = isNarrow ? Math.min(scaleX, scaleY) : Math.min(1, scaleX);
    const width = size.w / scale;
    const height = size.h / scale;

    const isPhone = size.w < 768;
    const yOffset = height - DESKTOP_H;
    const withDesktopY = pills.map((p) => ({ ...p, y: p.y + yOffset }));
    const placed = isPhone
      ? layoutPhonePillHomes(withDesktopY, width, height, scale, size.w)
      : withDesktopY;

    stage = (
      <div
        className="hero-pill-stage__scaled absolute left-0 top-0 origin-top-left"
        style={
          {
            width,
            height,
            transform: `scale(${scale})`,
            "--stage-scale": scale,
          } as CSSProperties
        }
      >
        <DropPills
          key={isPhone ? `phone-${size.w}` : "wide"}
          pills={placed}
          active={active}
          phonePack={isPhone ? { scale, viewportWidth: size.w } : undefined}
        />
      </div>
    );
  }

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-[11]">
      {stage}
    </div>
  );
}