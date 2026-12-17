import { cn } from "@/lib/utils";

type SkyHeroBottomBlendProps = {
  className?: string;
};

/** Fades light-sky hero into the white content section below (no hard seam). */
export function SkyHeroBottomBlend({ className }: SkyHeroBottomBlendProps) {
  return (
    <div
      className={cn("sky-hero-bottom-blend pointer-events-none absolute inset-x-0 bottom-0 z-[4]", className)}
      aria-hidden
    >
      <div className="sky-hero-bottom-blend__bloom" />
      <div className="sky-hero-bottom-blend__gradient" />
    </div>
  );
}