import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import { cn } from "@/lib/utils";

type SplitCtaButtonProps = {
  href: string;
  label: string;
  arrowSrc: string;
  buttonBgSrc: string;
  labelClassName?: string;
  className?: string;
};

/** Figma split CTA (arrow tile + label tile) — same layout as homepage About section */
export function SplitCtaButton({
  href,
  label,
  arrowSrc,
  buttonBgSrc,
  labelClassName = "text-white",
  className,
}: SplitCtaButtonProps) {
  return (
    <LinkTo
      href={href}
      className={cn(
        "relative inline-grid h-[52px] grid-cols-[max-content_max-content] place-items-start leading-none",
        className,
      )}
    >
      <span className="relative col-1 row-1 h-[52px] w-[64.628px]">
        <span className="absolute inset-[-11.54%_-19.68%_-34.62%_-18.57%]">
          <Image
            src={arrowSrc}
            alt=""
            width={65}
            height={52}
            className="block size-full max-w-none"
          />
        </span>
      </span>
      <span className="relative col-1 row-1 ml-[51.32px] h-[52px] w-[178.678px]">
        <span className="absolute top-0 left-[2.68px] flex h-[52px] w-[176px] items-center justify-center">
          <span className="pointer-events-none absolute inset-[-11.54%_-6.82%_-34.62%_-5.36%]">
            <Image
              src={buttonBgSrc}
              alt=""
              width={176}
              height={52}
              className="block size-full max-w-none"
            />
          </span>
          <span
            className={cn(
              "font-outfit relative z-10 whitespace-nowrap text-base leading-[1.5] font-medium",
              labelClassName,
            )}
          >
            {label}
          </span>
        </span>
      </span>
    </LinkTo>
  );
}