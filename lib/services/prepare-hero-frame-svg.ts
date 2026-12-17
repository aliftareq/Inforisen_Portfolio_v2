import fs from "node:fs";
import path from "node:path";

const FRAME_PATH = path.join(
  process.cwd(),
  "public/images/pages/services/hero/hero-frame.svg",
);

const MARKUP_CACHE_VERSION = 6;

let cachedMarkup: string | null = null;
let cachedMarkupVersion: number | null = null;

/** Remove full-frame baked ASCII PNG only — cloud patterns + live `SkyHeroAscii` stay. */
function stripBakedAsciiOverlay(svg: string): string {
  let out = svg;

  out = out.replace(
    /<rect width="1920" height="882" fill="url\(#pattern2_26522_3138\)"\/>\s*/g,
    "",
  );
  out = out.replace(
    /<pattern id="pattern2_26522_3138"[\s\S]*?<\/pattern>\s*/g,
    "",
  );
  out = out.replace(/<image id="image1_26522_3138"[\s\S]*?\/>/g, "");

  return out;
}

/** Inline Figma Services hero frame: sky, drift clouds, glow (ASCII is `SkyHeroAscii`). */
export function getServicesHeroFrameSvgMarkup(): string {
  if (cachedMarkup && cachedMarkupVersion === MARKUP_CACHE_VERSION) {
    return cachedMarkup;
  }

  let svg = fs.readFileSync(FRAME_PATH, "utf-8");
  svg = stripBakedAsciiOverlay(svg);

  svg = svg.replace(/<svg width="1920" height="882"\s*/, "<svg ");

  svg = svg.replace(
    /viewBox="0 0 1920 \d+"/,
    'viewBox="0 0 1920 882" preserveAspectRatio="xMidYMid slice" class="services-hero-frame" aria-hidden="true" focusable="false"',
  );

  svg = svg.replace(
    /<g opacity="0\.7" filter="(url\(#filter0_f_[^"]+\))">/,
    '<g class="services-hero-sky-glow" opacity="1" filter="$1">',
  );

  svg = svg.replace('fill-opacity="0.35"', 'fill-opacity="0.52"');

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