"use client";

import { useEffect, useRef, useState } from "react";

import { DropPills, type DropPill } from "@/components/drop-pills";

const DESKTOP_H = 882;
/** Narrowest width the desktop layout fits into without clipping. */
const DESKTOP_MIN_W = 1040;
const PHONE_W = 520;

/** Phone layout: [x from centre, row from top, tilt]. Same scattered look as desktop. */
const PHONE: Record<string, [number, number, number]> = {
  "Branding & Identity": [6, 0, 0],
  "Digital Strategy": [-112, 1, -6],
  "Visual Design": [118, 1, 3],
  "Product Design": [-124, 2, 2],
  "Web Development": [108, 2, 8],
  "Interaction Design": [-112, 3, -2],
  "Creative Direction": [118, 3, 5],
  "UI/UX Design": [-126, 4, -8],
  "Content Strategy": [106, 4, -4],
  "Graphic Design": [-108, 5, 5],
  "Motion Design": [120, 5, 8],
  "Marketing & SEO": [-4, 6, 0],
};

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
  if (size && size.w > 0) {
    const phone = size.w < 768;
    const scale = phone
      ? Math.min(0.8, size.w / PHONE_W)
      : Math.min(1, size.w / DESKTOP_MIN_W);
    const width = size.w / scale;
    const height = size.h / scale;

    const placed = pills.map((p) => {
      const slot = PHONE[p.label];
      if (phone && slot) {
        const [x, row, rotate] = slot;
        return { label: p.label, x, y: height - 40 - (6 - row) * 66, rotate };
      }
      // Desktop layout, kept aligned to the bottom of the hero
      return { ...p, y: p.y + height - DESKTOP_H };
    });

    stage = (
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width, height, transform: `scale(${scale})` }}
      >
        <DropPills pills={placed} active={active} />
      </div>
    );
  }

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-[11]">
      {stage}
    </div>
  );
}