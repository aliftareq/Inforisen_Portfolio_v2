import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type HeadingScriptAccentProps = {
  children: ReactNode;
  className?: string;
};

/** Playball accent in section headings (regular weight, brand color). */
export function HeadingScriptAccent({
  children,
  className,
}: HeadingScriptAccentProps) {
  return (
    <span className={cn("heading-script-accent", className)}>{children}</span>
  );
}