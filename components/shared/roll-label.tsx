import { cn } from "@/lib/utils";

import "@/styles/roll-label.css";

type RollLabelProps = {
  children: string;
  className?: string;
  accentClassName?: string;
};

/** Two-line roll swap when parent has `roll-label-trigger` */
export function RollLabel({
  children,
  className,
  accentClassName = "roll-label-line--accent",
}: RollLabelProps) {
  return (
    <span className={cn("roll-label", className)}>
      <span className="roll-label-track">
        <span className="roll-label-line">{children}</span>
        <span className={cn("roll-label-line", accentClassName)} aria-hidden>
          {children}
        </span>
      </span>
    </span>
  );
}