import Link from "next/link";
import type { ComponentProps } from "react";

export type LinkToProps = ComponentProps<typeof Link>;

/**
 * Project-wide link wrapper around `next/link`.
 * Prefer this over importing `Link` from `next/link` directly.
 */
export function LinkTo(props: LinkToProps) {
  return <Link {...props} />;
}
