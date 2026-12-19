import { cn } from "@/lib/utils";

type SectionMetaAccentProps = {
  className?: string;
};

/** Figma section meta: vertical brand bar beside index/title (0.125rem × 2.5625rem). */
export function SectionMetaAccent({ className }: SectionMetaAccentProps) {
  return (
    <span
      className={cn("block h-[2.5625rem] w-0.5 shrink-0 bg-brand", className)}
      aria-hidden
    />
  );
}