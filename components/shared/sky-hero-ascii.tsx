import { HeroAsciiLayer } from "@/components/shared/hero-ascii-layer";
import { SERVICES_ASCII_PROPS } from "@/components/ui/gradient-ascii";

/** Curved light-sky ASCII — shared by services, about, blog, careers, legal heroes. */
export function SkyHeroAscii() {
  return (
    <HeroAsciiLayer
      useHomeMask={false}
      className="services-hero-ascii-fade pointer-events-auto flex items-center justify-center mix-blend-screen"
      gradientClassName="shrink-0 min-h-0 min-w-0"
      asciiProps={SERVICES_ASCII_PROPS}
    />
  );
}