"use client";

import { LinkTo } from "@/components/shared/link-to";
import {
  SplitCtaLabelText,
  type SplitCtaLabelMotion,
} from "@/components/shared/split-cta-label-text";
import { SplitCtaArrowIcon } from "@/components/shared/split-cta-arrow-icon";
import {
  splitCtaPresets,
  type SplitCtaVariant,
} from "@/lib/split-cta-presets";
import { cn } from "@/lib/utils";
import { useCallback, useReducer, useState } from "react";

import "@/styles/built-split-cta.css";

type SplitCtaSize = "md" | "sm";

type SplitCtaButtonProps = {
  href: string;
  label: string;
  variant?: SplitCtaVariant;
  /** @deprecated Tiles are CSS-built; preset `variant` sets label color */
  arrowSrc?: string;
  /** @deprecated Tiles are CSS-built; preset `variant` sets label color */
  buttonBgSrc?: string;
  labelClassName?: string;
  /** Per-letter roll by default; `shift` for CTAs inside scaled hero reveals */
  labelMotion?: SplitCtaLabelMotion;
  size?: SplitCtaSize;
  className?: string;
  tabIndex?: number;
  "aria-hidden"?: boolean;
};

type SplitCtaSubmitButtonProps = Omit<SplitCtaButtonProps, "href"> & {
  type?: "submit" | "button";
};

function splitCtaShellClassName(
  variant: SplitCtaVariant,
  size: SplitCtaSize,
  className?: string,
) {
  return cn(
    "built-split-cta group relative inline-block shrink-0 leading-none",
    variant === "white" && "built-split-cta--white",
    variant === "blur" && "built-split-cta--blur",
    size === "sm" && "built-split-cta--sm",
    "rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-black/20 focus-visible:ring-offset-2",
    className,
  );
}

function useSplitCtaLabelRoll() {
  const [rolling, setRolling] = useState(false);
  const [rollKey, bumpRollKey] = useReducer((n: number) => n + 1, 0);

  const activateRoll = useCallback(() => {
    setRolling(true);
    bumpRollKey();
  }, []);

  const deactivateRoll = useCallback(() => {
    setRolling(false);
  }, []);

  return { rolling, rollKey, activateRoll, deactivateRoll };
}

function SplitCtaContent({
  label,
  variant,
  labelClassName,
  labelMotion,
  rolling,
  rollKey,
}: {
  label: string;
  variant: SplitCtaVariant;
  labelClassName: string;
  labelMotion: SplitCtaLabelMotion;
  rolling: boolean;
  rollKey: number;
}) {
  return (
    <span className="built-split-cta__canvas">
      <span className="built-split-cta__arrow-cap">
        <span className="built-split-cta__arrow-shape" aria-hidden />
        <span
          className={cn(
            "built-split-cta__arrow-icon",
            variant === "white" ? "text-[#222E48]" : "text-white",
          )}
          aria-hidden
        >
          <SplitCtaArrowIcon />
        </span>
      </span>
      <span className="built-split-cta__label-row">
        <span className="built-split-cta__label-shape" aria-hidden />
        <span
          className={cn("built-split-cta__label-text", labelClassName)}
          aria-hidden
        >
          <SplitCtaLabelText
            label={label}
            rolling={rolling}
            rollKey={rollKey}
            motion={labelMotion}
          />
        </span>
      </span>
    </span>
  );
}

/** Figma split CTA — CSS tiles + vector arrow (26522:3093) */
export function SplitCtaButton({
  href,
  label,
  variant = "black",
  labelClassName: labelClassNameProp,
  labelMotion = "roll",
  size = "md",
  className,
  tabIndex,
  "aria-hidden": ariaHidden,
}: SplitCtaButtonProps) {
  const labelClassName = labelClassNameProp ?? splitCtaPresets[variant].labelClassName;
  const { rolling, rollKey, activateRoll, deactivateRoll } = useSplitCtaLabelRoll();

  return (
    <LinkTo
      href={href}
      tabIndex={tabIndex}
      aria-hidden={ariaHidden}
      aria-label={label}
      className={splitCtaShellClassName(variant, size, className)}
      onMouseEnter={activateRoll}
      onMouseLeave={deactivateRoll}
      onFocus={activateRoll}
      onBlur={deactivateRoll}
    >
      <SplitCtaContent
        label={label}
        variant={variant}
        labelClassName={labelClassName}
        labelMotion={labelMotion}
        rolling={rolling}
        rollKey={rollKey}
      />
    </LinkTo>
  );
}

export function SplitCtaSubmitButton({
  label,
  variant = "black",
  labelClassName: labelClassNameProp,
  labelMotion = "roll",
  size = "md",
  className,
  type = "submit",
  tabIndex,
  "aria-hidden": ariaHidden,
}: SplitCtaSubmitButtonProps) {
  const labelClassName = labelClassNameProp ?? splitCtaPresets[variant].labelClassName;
  const { rolling, rollKey, activateRoll, deactivateRoll } = useSplitCtaLabelRoll();

  return (
    <button
      type={type}
      tabIndex={tabIndex}
      aria-hidden={ariaHidden}
      aria-label={label}
      className={splitCtaShellClassName(variant, size, className)}
      onMouseEnter={activateRoll}
      onMouseLeave={deactivateRoll}
      onFocus={activateRoll}
      onBlur={deactivateRoll}
    >
      <SplitCtaContent
        label={label}
        variant={variant}
        labelClassName={labelClassName}
        labelMotion={labelMotion}
        rolling={rolling}
        rollKey={rollKey}
      />
    </button>
  );
}