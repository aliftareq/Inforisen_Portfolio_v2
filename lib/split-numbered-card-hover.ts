import { cn } from "@/lib/utils";

export const SPLIT_NUMBERED_CARD_HOVER_EASE =
  "ease-[cubic-bezier(0.22,1,0.36,1)]";

export const splitNumberedCardHoverFill = (delayClass?: string) =>
  cn(
    "pointer-events-none absolute inset-0 z-0 origin-left scale-x-0 bg-black",
    "motion-safe:transition-transform motion-safe:duration-[420ms]",
    SPLIT_NUMBERED_CARD_HOVER_EASE,
    delayClass,
    "group-hover/row:scale-x-100 group-focus-within/row:scale-x-100",
    "motion-reduce:scale-x-100 motion-reduce:transition-none",
  );

export const splitNumberedCardTextHover = (delayClass?: string) =>
  cn(
    "transition-colors motion-safe:duration-[420ms]",
    SPLIT_NUMBERED_CARD_HOVER_EASE,
    delayClass,
    "motion-reduce:transition-none",
  );

export const splitNumberedCardIconHover = () =>
  cn(
    "size-5 max-w-none motion-safe:transition-[filter] motion-safe:duration-[420ms]",
    SPLIT_NUMBERED_CARD_HOVER_EASE,
    "group-hover/row:brightness-0 group-hover/row:invert",
    "group-focus-within/row:brightness-0 group-focus-within/row:invert",
    "motion-reduce:transition-none",
  );