import type { ReactNode } from "react";

export type SplitNumberedCardListItem = {
  id: string;
  /** Display index, e.g. `01`, `02` */
  number: string;
  title: string;
  description: string;
  /** Image URL or custom node for the badge icon */
  icon: ReactNode | string;
};

export type SplitNumberedCardListProps = {
  items: SplitNumberedCardListItem[];
  className?: string;
  /** Gap between rows (`space-y-*` / flex gap) */
  rowGapClassName?: string;
  /** Gap between pill and content card */
  splitGapClassName?: string;
  /**
   * Change this value to replay the scroll-triggered reveal
   * (e.g. route change, tab switch, or manual replay control).
   */
  replayKey?: string | number;
};