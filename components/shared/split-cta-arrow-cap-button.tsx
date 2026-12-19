"use client";

import Image from "next/image";

import { cn } from "@/lib/utils";

const NAV_BUTTON_INSET =
  "pointer-events-none absolute inset-[-11.54%_-19.68%_-34.62%_-18.57%]";

type SplitCtaArrowCapButtonProps = {
  direction: "prev" | "next";
  onClick: () => void;
  navPrevSrc: string;
  navNextSrc: string;
  className?: string;
  "aria-label": string;
};

/** Figma testimonial nav — split-CTA arrow tile (exported SVG with gradient + shadow). */
export function SplitCtaArrowCapButton({
  direction,
  onClick,
  navPrevSrc,
  navNextSrc,
  className,
  "aria-label": ariaLabel,
}: SplitCtaArrowCapButtonProps) {
  const isPrev = direction === "prev";
  const src = isPrev ? navPrevSrc : navNextSrc;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(
        "relative h-[52px] w-[64.628px] shrink-0 cursor-pointer overflow-visible",
        "rounded-sm outline-none transition-transform duration-200 ease-out",
        "focus-visible:ring-2 focus-visible:ring-[#1687ff]/40 focus-visible:ring-offset-2",
        "hover:scale-[1.03] active:scale-[0.98]",
        "motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100",
        className,
      )}
    >
      <span
        className={cn(
          NAV_BUTTON_INSET,
          isPrev && "-scale-y-100 rotate-180",
        )}
        aria-hidden
      >
        <Image
          src={src}
          alt=""
          width={89}
          height={76}
          className="block size-full max-w-none"
        />
      </span>
    </button>
  );
}