import { forwardRef, type ComponentProps, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Single source of truth for pill labels (mobile-first). */
export const bottomNavLabelClassName =
  "whitespace-nowrap font-medium leading-none text-[#202020] text-[14px] min-[400px]:text-[15px] sm:text-[16px] max-[339px]:text-[13px]";

/** Figma components 26352:8009 / 26352:8040 / 26439:27982 */
const shellClassName =
  "relative flex h-[44px] shrink-0 items-center justify-center overflow-hidden rounded-[12px] shadow-[0_2px_6px_rgba(0,0,0,0.18)] sm:h-[46px]";

function PillChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[12px] bg-white"
      />
      <span className="relative flex items-center overflow-visible">
        {children}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_2px_6px_rgba(224,224,224,0.13)]"
      />
    </>
  );
}

export function BottomNavPill({
  className,
  children,
  ...props
}: ComponentProps<"div"> & { children: ReactNode }) {
  return (
    <div className={cn(shellClassName, className)} {...props}>
      <PillChrome>{children}</PillChrome>
    </div>
  );
}

export const BottomNavPillButton = forwardRef<
  HTMLButtonElement,
  ComponentProps<"button"> & { children: ReactNode }
>(function BottomNavPillButton({ className, children, ...props }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      className={cn(shellClassName, className)}
      {...props}
    >
      <PillChrome>{children}</PillChrome>
    </button>
  );
});