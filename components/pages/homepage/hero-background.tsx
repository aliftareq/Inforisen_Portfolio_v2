import Image from "next/image";
import { cn } from "@/lib/utils";

type HeroBackgroundProps = {
  backgroundSrc: string;
  className?: string;
};

export function HeroBackground({ backgroundSrc, className }: HeroBackgroundProps) {
  return (
    <Image
      src={backgroundSrc}
      alt=""
      fill
      priority
      sizes="100vw"
      className={cn("object-cover object-top", className)}
    />
  );
}