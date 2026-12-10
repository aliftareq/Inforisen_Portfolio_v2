import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import {
  splitCtaPresets,
  type SplitCtaVariant,
} from "@/lib/split-cta-presets";
import { cn } from "@/lib/utils";

type SplitCtaSize = "md" | "sm";

type SplitCtaLayout = {
  root: string;
  arrowWrap: string;
  arrowInset: string;
  arrowImage: { width: number; height: number };
  labelWrap: string;
  labelInner: string;
  labelBgInset: string;
  labelBgImage: { width: number; height: number };
  labelText: string;
  shadow: string;
};

/** About / hero — 76px-tall filtered artwork */
const layoutBlackMd: SplitCtaLayout = {
  root: "h-[52px]",
  arrowWrap: "h-[52px] w-[64.628px]",
  arrowInset: "inset-[-11.54%_-19.68%_-34.62%_-18.57%]",
  arrowImage: { width: 65, height: 52 },
  labelWrap: "ml-[51.32px] h-[52px] w-[178.678px]",
  labelInner:
    "top-0 left-[2.68px] flex h-[52px] w-[176px] items-center justify-center",
  labelBgInset: "inset-[-11.54%_-6.82%_-34.62%_-5.36%]",
  labelBgImage: { width: 176, height: 52 },
  labelText: "text-base",
  shadow: "drop-shadow-[0px_2px_3px_rgba(0,0,0,0.16)]",
};

/** Benefits “Know About Us” — compact white SVGs (Figma 26302:25496) */
const layoutWhiteMd: SplitCtaLayout = {
  root: "h-[52px]",
  arrowWrap: "h-[52px] w-[69.405px]",
  arrowInset: "inset-[-7.69%_-2.8%_-15.38%_-8.64%]",
  arrowImage: { width: 77, height: 64 },
  labelWrap: "ml-[55.12px] h-[52px] w-[191.885px]",
  labelInner:
    "top-0 left-[-1.12px] flex h-[52px] w-[180px] items-center justify-center",
  labelBgInset: "inset-[0_0_0_1.39%]",
  labelBgImage: { width: 178, height: 52 },
  labelText: "text-base leading-[1.35] font-[510]",
  shadow: "drop-shadow-[0px_2px_3px_rgba(0,0,0,0.16)]",
};

/** Job cards — blur gradient, 48px row */
const layoutBlurSm: SplitCtaLayout = {
  root: "h-[48px]",
  arrowWrap: "h-[48px] w-[64.066px]",
  arrowInset: "inset-[-7.69%_-2.8%_-15.38%_-8.64%]",
  arrowImage: { width: 71, height: 59 },
  labelWrap: "ml-[50.88px] h-[48px] w-[177.124px]",
  labelInner:
    "top-0 left-[-1.03px] flex h-[48px] w-[178.154px] items-center justify-center",
  labelBgInset: "inset-[0_0_0_1.33%]",
  labelBgImage: { width: 178, height: 48 },
  labelText: "text-[15px] leading-[1.35] font-[510]",
  shadow: "drop-shadow-[0px_1.846px_2.769px_rgba(0,0,0,0.16)]",
};

function resolveLayout(
  variant: SplitCtaVariant,
  size: SplitCtaSize,
): SplitCtaLayout {
  if (variant === "white" && size === "md") return layoutWhiteMd;
  if (variant === "blur" && size === "sm") return layoutBlurSm;
  if (size === "sm") return layoutBlurSm;
  return layoutBlackMd;
}

type SplitCtaButtonProps = {
  href: string;
  label: string;
  variant?: SplitCtaVariant;
  arrowSrc?: string;
  buttonBgSrc?: string;
  labelClassName?: string;
  size?: SplitCtaSize;
  className?: string;
  tabIndex?: number;
  "aria-hidden"?: boolean;
};

/** Figma split CTA (arrow tile + label tile) */
export function SplitCtaButton({
  href,
  label,
  variant = "black",
  arrowSrc: arrowSrcProp,
  buttonBgSrc: buttonBgSrcProp,
  labelClassName: labelClassNameProp,
  size = "md",
  className,
  tabIndex,
  "aria-hidden": ariaHidden,
}: SplitCtaButtonProps) {
  const preset = splitCtaPresets[variant];
  const arrowSrc = arrowSrcProp ?? preset.arrowSrc;
  const buttonBgSrc = buttonBgSrcProp ?? preset.buttonBgSrc;
  const labelClassName = labelClassNameProp ?? preset.labelClassName;
  const s = resolveLayout(variant, size);

  return (
    <LinkTo
      href={href}
      tabIndex={tabIndex}
      aria-hidden={ariaHidden}
      className={cn(
        "relative inline-grid grid-cols-[max-content_max-content] place-items-start leading-none",
        s.root,
        s.shadow,
        className,
      )}
    >
      <span className={cn("relative col-1 row-1", s.arrowWrap)}>
        <span className={cn("absolute", s.arrowInset)}>
          <Image
            src={arrowSrc}
            alt=""
            width={s.arrowImage.width}
            height={s.arrowImage.height}
            className="block size-full max-w-none"
          />
        </span>
      </span>
      <span className={cn("relative col-1 row-1", s.labelWrap)}>
        <span className={cn("absolute", s.labelInner)}>
          <span
            className={cn(
              "pointer-events-none absolute",
              s.labelBgInset,
            )}
          >
            <Image
              src={buttonBgSrc}
              alt=""
              width={s.labelBgImage.width}
              height={s.labelBgImage.height}
              className="block size-full max-w-none"
            />
          </span>
          <span
            className={cn(
              "font-outfit relative z-10 whitespace-nowrap",
              s.labelText,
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