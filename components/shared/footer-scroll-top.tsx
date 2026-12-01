"use client";

import Image from "next/image";

import { cn } from "@/lib/utils";

type FooterScrollTopProps = {
  arrowSrc: string;
  dotSrc: string;
  className?: string;
};

export function FooterScrollTop({
  arrowSrc,
  dotSrc,
  className,
}: FooterScrollTopProps) {
  return (
    <button
      type="button"
      aria-label="Back to top"
      className={cn(
        "absolute left-1/2 z-20 flex -translate-x-1/2 items-start bg-black",
        "top-[calc(-49px*100cqw/1880px)]",
        "size-[clamp(3rem,calc(64px*100cqw/1880px),4rem)]",
        "rounded-[clamp(24px,calc(32px*100cqw/1880px),32px)]",
        "p-[clamp(0.75rem,calc(17.778px*100cqw/1880px),18px)]",
        className,
      )}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <span className="relative size-[clamp(1.5rem,calc(28.444px*100cqw/1880px),28.5px)] shrink-0">
        <Image
          src={arrowSrc}
          alt=""
          width={28}
          height={28}
          className="block size-full max-w-none"
        />
      </span>
      <span
        className={cn(
          "pointer-events-none absolute",
          "left-[83.32%] top-[42.59%]",
          "size-[clamp(5px,calc(7.111px*100cqw/1880px),7.2px)]",
        )}
      >
        <Image
          src={dotSrc}
          alt=""
          width={7}
          height={7}
          className="block size-full max-w-none"
        />
      </span>
    </button>
  );
}