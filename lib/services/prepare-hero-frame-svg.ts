import fs from "node:fs";
import path from "node:path";

const FRAME_PATH = path.join(
  process.cwd(),
  "public/images/pages/services/hero/Frame 2147243690.svg",
);

let cachedMarkup: string | null = null;

/** Inline Figma frame with hooks for cloud drift (single source of truth for hero bg). */
export function getHeroFrameSvgMarkup(): string {
  if (cachedMarkup) return cachedMarkup;

  let svg = fs.readFileSync(FRAME_PATH, "utf-8");

  svg = svg.replace(
    'viewBox="0 0 1920 920"',
    'viewBox="0 0 1920 920" preserveAspectRatio="xMidYMid slice" class="services-hero-frame" aria-hidden="true" focusable="false"',
  );

  svg = svg.replace(
    '<g opacity="0.3" style="mix-blend-mode:screen">',
    '<g class="services-hero-cloud services-hero-cloud--bleed" opacity="0.3" style="mix-blend-mode:screen">',
  );
  svg = svg.replace(
    '<g opacity="0.6" style="mix-blend-mode:screen">',
    '<g class="services-hero-cloud services-hero-cloud--right" opacity="0.6" style="mix-blend-mode:screen">',
  );
  svg = svg.replace(
    '<g opacity="0.5" style="mix-blend-mode:screen">',
    '<g class="services-hero-cloud services-hero-cloud--left" opacity="0.5" style="mix-blend-mode:screen">',
  );

  cachedMarkup = svg;
  return cachedMarkup;
}