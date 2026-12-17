import { HeroAsciiLayer } from "@/components/shared/hero-ascii-layer";
import { SKY_HERO_ASCII_PROPS } from "@/components/ui/gradient-ascii";

/** Curved light-sky ASCII — shared by services, about, blog, careers, legal heroes. */
export function SkyHeroAscii() {
  return (
    <HeroAsciiLayer
      useHomeMask={false}
      className="services-hero-ascii-fade pointer-events-auto size-full mix-blend-screen"
      gradientClassName="size-full min-h-0 min-w-0"
      asciiProps={SKY_HERO_ASCII_PROPS}
    />
  );
}