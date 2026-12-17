import { LinkTo } from "@/components/shared/link-to";
import type { AboutFloatingBadge } from "@/types/home/about";
import { cn } from "@/lib/utils";

type FloatingBadgeProps = {
  badge: AboutFloatingBadge;
  className?: string;
  /** When false, parent handles rotation (e.g. motion wrapper). */
  applyRotation?: boolean;
};

export function FloatingBadge({
  badge,
  className,
  applyRotation = true,
}: FloatingBadgeProps) {
  return (
    <LinkTo
      href={badge.href}
      className={cn(
        "z-10 rounded-full px-5 py-2 text-sm leading-[1.35] font-headline text-white whitespace-nowrap shadow-sm transition-opacity hover:opacity-90",
        className,
      )}
      style={{
        backgroundColor: badge.backgroundColor,
        transform: applyRotation
          ? `rotate(${badge.rotationDeg}deg)`
          : undefined,
      }}
    >
      {badge.label}
    </LinkTo>
  );
}