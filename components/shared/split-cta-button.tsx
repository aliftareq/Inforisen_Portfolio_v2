import { LinkTo } from "@/components/shared/link-to";
import { RollLabel } from "@/components/shared/roll-label";
import { SplitCtaArrowIcon } from "@/components/shared/split-cta-arrow-icon";
import {
  splitCtaPresets,
  type SplitCtaVariant,
} from "@/lib/split-cta-presets";
import { cn } from "@/lib/utils";

import "@/styles/built-split-cta.css";
import "@/styles/roll-label.css";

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
    "built-split-cta roll-label-trigger group relative inline-grid grid-cols-[max-content_max-content] place-items-start leading-none",
    variant === "white" && "built-split-cta--white",
    variant === "blur" && "built-split-cta--blur",
    size === "sm" && "built-split-cta--sm",
    "rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[#1486ff] focus-visible:ring-offset-2",
    className,
  );
}

function SplitCtaContent({
  label,
  variant,
  labelClassName,
}: {
  label: string;
  variant: SplitCtaVariant;
  labelClassName: string;
}) {
  return (
    <>
      <span
        className="relative col-1 row-1"
        style={{ width: "var(--built-split-cta-arrow-w)", height: "var(--built-split-cta-h)" }}
      >
        <span className="built-split-cta__arrow-shape absolute inset-0" aria-hidden />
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
      <span className="built-split-cta__label-row col-1 row-1">
        <span className="built-split-cta__label-shape" aria-hidden />
        <span className={cn("built-split-cta__label-text", labelClassName)}>
          <RollLabel>{label}</RollLabel>
        </span>
      </span>
    </>
  );
}

/** Figma split CTA — CSS tiles + vector arrow (26522:3093) */
export function SplitCtaButton({
  href,
  label,
  variant = "black",
  labelClassName: labelClassNameProp,
  size = "md",
  className,
  tabIndex,
  "aria-hidden": ariaHidden,
}: SplitCtaButtonProps) {
  const labelClassName = labelClassNameProp ?? splitCtaPresets[variant].labelClassName;

  return (
    <LinkTo
      href={href}
      tabIndex={tabIndex}
      aria-hidden={ariaHidden}
      className={splitCtaShellClassName(variant, size, className)}
    >
      <SplitCtaContent label={label} variant={variant} labelClassName={labelClassName} />
    </LinkTo>
  );
}

export function SplitCtaSubmitButton({
  label,
  variant = "black",
  labelClassName: labelClassNameProp,
  size = "md",
  className,
  type = "submit",
  tabIndex,
  "aria-hidden": ariaHidden,
}: SplitCtaSubmitButtonProps) {
  const labelClassName = labelClassNameProp ?? splitCtaPresets[variant].labelClassName;

  return (
    <button
      type={type}
      tabIndex={tabIndex}
      aria-hidden={ariaHidden}
      className={splitCtaShellClassName(variant, size, className)}
    >
      <SplitCtaContent label={label} variant={variant} labelClassName={labelClassName} />
    </button>
  );
}
