"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

import { useStackingCardsScroll } from "@/hooks/use-stacking-cards-scroll";
import { STACKING_CARD_STICKY_TOP } from "@/lib/stacking-cards/constants";

import "@/styles/stacking-cards.css";

type ServicesProjectsStackProps = {
  children: ReactNode;
};

export function ServicesProjectsStack({ children }: ServicesProjectsStackProps) {
  const wrapperRef = useRef<HTMLUListElement>(null);
  useStackingCardsScroll({ wrapperRef });

  return (
    <ul
      ref={wrapperRef}
      className="stacking-cards"
      style={
        {
          "--stacking-card-sticky-top": STACKING_CARD_STICKY_TOP,
        } as CSSProperties
      }
    >
      {children}
    </ul>
  );
}