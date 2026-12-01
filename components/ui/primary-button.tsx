import Image from "next/image";
import { cva, type VariantProps } from "class-variance-authority";

import { LinkTo } from "@/components/shared/link-to";
import { cn } from "@/lib/utils";

const ARROW_INSET =
  "absolute inset-[-7.69%_-2.8%_-15.38%_-8.64%]";

const primaryButtonVariants = cva(
  "relative inline-flex h-[52px] max-w-full shrink-0 items-center leading-none",
  {
    variants: {
      variant: {
        light: "",
        brand: "",
      },
    },
    defaultVariants: {
      variant: "light",
    },
  },
);

const variantAssets = {
  light: {
    arrowSrc: "/images/home/cta-arrow.svg",
    buttonBgSrc: "/images/home/cta-button-bg.svg",
    labelClassName: "text-black",
    pillClassName: "drop-shadow-[0_2px_3px_rgba(0,0,0,0.16)]",
  },
  brand: {
    arrowSrc: "/images/pages/home/about/cta-arrow.svg",
    buttonBgSrc: "/images/pages/home/about/cta-button-bg.svg",
    labelClassName: "text-white",
    pillClassName: "",
  },
} as const;

type PrimaryButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
} & VariantProps<typeof primaryButtonVariants>;

export function PrimaryButton({
  href,
  children,
  variant = "light",
  className,
}: PrimaryButtonProps) {
  const assets = variantAssets[variant ?? "light"];

  return (
    <LinkTo
      href={href}
      className={cn(primaryButtonVariants({ variant }), className)}
    >
      <span className="relative z-10 h-[52px] w-[69px] shrink-0">
        <span className={ARROW_INSET}>
          <Image
            src={assets.arrowSrc}
            alt=""
            width={69}
            height={52}
            className="block size-full max-w-none"
          />
        </span>
      </span>

      <span
        className={cn(
          "relative -ml-3.5 flex h-[52px] min-w-[193px] items-center justify-center px-10",
          assets.pillClassName,
        )}
      >
        <Image
          src={assets.buttonBgSrc}
          alt=""
          fill
          sizes="(max-width: 768px) 70vw, 280px"
          className="pointer-events-none object-fill"
        />
        <span
          className={cn(
            "relative z-10 text-center text-base leading-[1.35] font-[510] whitespace-nowrap",
            assets.labelClassName,
          )}
        >
          {children}
        </span>
      </span>
    </LinkTo>
  );
}

export { primaryButtonVariants };