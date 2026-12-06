import fs from "node:fs";
import path from "node:path";

const FRAME_PATH = path.join(
  process.cwd(),
  "public/images/pages/services/hero/Frame 2147243690.svg",
);

const MARKUP_CACHE_VERSION = 3;

let cachedMarkup: string | null = null;
let cachedMarkupVersion: number | null = null;

/** Inline Figma frame with hooks for cloud drift (single source of truth for hero bg). */
export function getHeroFrameSvgMarkup(): string {
  if (cachedMarkup && cachedMarkupVersion === MARKUP_CACHE_VERSION) {
    return cachedMarkup;
  }

  let svg = fs.readFileSync(FRAME_PATH, "utf-8");

  svg = svg.replace(
    'viewBox="0 0 1920 920"',
    'viewBox="0 0 1920 920" preserveAspectRatio="xMidYMid slice" class="services-hero-frame" aria-hidden="true" focusable="false"',
  );

  svg = svg.replace(
    '<g opacity="0.7" filter="url(#filter0_f_27601_9663)">',
    '<g class="services-hero-sky-glow" opacity="1" filter="url(#filter0_f_27601_9663)">',
  );

  svg = svg.replace(
    'fill-opacity="0.35"',
    'fill-opacity="0.52"',
  );

  svg = svg.replace(
    '<g opacity="0.3" style="mix-blend-mode:screen">',
    '<g class="services-hero-cloud services-hero-cloud--bleed" opacity="0.95" style="mix-blend-mode:screen">',
  );
  svg = svg.replace(
    '<g opacity="0.6" style="mix-blend-mode:screen">',
    '<g class="services-hero-cloud services-hero-cloud--right" opacity="1" style="mix-blend-mode:screen">',
  );
  svg = svg.replace(
    '<g opacity="0.5" style="mix-blend-mode:screen">',
    '<g class="services-hero-cloud services-hero-cloud--left" opacity="0.95" style="mix-blend-mode:screen">',
  );

  cachedMarkup = svg;
  cachedMarkupVersion = MARKUP_CACHE_VERSION;
  return cachedMarkup;
}