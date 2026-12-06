import Image from "next/image";
import { HeroAsciiLayer } from "@/components/shared/hero-ascii-layer";
import { cn } from "@/lib/utils";

type HeroBackgroundProps = {
  backgroundSrc: string;
  className?: string;
};

export function HeroBackground({ backgroundSrc, className }: HeroBackgroundProps) {
  return (
    <div className={cn("absolute inset-0", className)}>
      <Image src={backgroundSrc} alt="" fill priority sizes="100vw" className="object-cover object-top" />
      <HeroAsciiLayer className="mix-blend-screen" />
    </div>
  );
}
