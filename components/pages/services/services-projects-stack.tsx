import { type CSSProperties, type ReactNode } from "react";

import {
  STACKING_CARD_STICKY_STEP,
  STACKING_CARD_STICKY_TOP,
} from "@/lib/stacking-cards/constants";

import "@/styles/stacking-cards.css";

type ServicesProjectsStackProps = {
  children: ReactNode;
};

/** Sticky card stack with staggered tops (Design Monks industry case-study pattern). */
export function ServicesProjectsStack({ children }: ServicesProjectsStackProps) {
  return (
    <ul
      className="stacking-cards"
      style={
        {
          "--stacking-card-sticky-top": STACKING_CARD_STICKY_TOP,
          "--stacking-card-sticky-step": STACKING_CARD_STICKY_STEP,
        } as CSSProperties
      }
    >
      {children}
    </ul>
  );
}