import { cn } from "@/lib/utils";

const LOGO_MARK_1X = "/images/shared/logo-mark.png";
const LOGO_MARK_SRC_SET = [
  `${LOGO_MARK_1X} 1x`,
  "/images/shared/logo-mark@2x.png 2x",
  "/images/shared/logo-mark@3x.png 3x",
  "/images/shared/logo-mark@4x.png 4x",
].join(", ");

type LogoMarkProps = {
  className?: string;
  priority?: boolean;
};

/** Figma 26198:10484 — circular badge with crisp mark (hi-DPI srcSet) */
export function LogoMark({ className, priority = false }: LogoMarkProps) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-[#0474ea] p-2",
        "shadow-[0_2px_3px_rgba(0,0,0,0.12)]",
        className,
      )}
    >
      <span className="relative block h-[23.592px] w-[25.455px] shrink-0">
        <img
          src={LOGO_MARK_1X}
          srcSet={LOGO_MARK_SRC_SET}
          alt=""
          width={25}
          height={24}
          decoding="sync"
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          className="pointer-events-none block size-full object-contain [transform:translateZ(0)]"
          aria-hidden
        />
      </span>
    </span>
  );
}