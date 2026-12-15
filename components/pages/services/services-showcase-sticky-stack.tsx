"use client";

import { useRef, type CSSProperties } from "react";

import { CardSticky, ContainerScroll } from "@/components/ui/cards-stack";
import { useStackingCardsScroll } from "@/hooks/use-stacking-cards-scroll";
import { SERVICES_SHOWCASE_STICKY_TOP } from "@/lib/stacking-cards/constants";
import type { ServicesCardsData } from "@/types/services/page";

import { ServiceCard } from "./service-card";

import "@/styles/services-showcase.css";

/** vh between card handoffs; rem term ≈ card block height in flow */
const SCROLL_VH_PER_CARD_STEP = 12;
const CARD_ROW_HEIGHT_REM = 36.75;

type ServicesShowcaseStickyStackProps = {
  items: ServicesCardsData["items"];
  assets: ServicesCardsData["assets"];
};

export function ServicesShowcaseStickyStack({
  items,
  assets,
}: ServicesShowcaseStickyStackProps) {
  const stackRef = useRef<HTMLDivElement>(null);

  useStackingCardsScroll({
    wrapperRef: stackRef,
    cardSelector: ".services-showcase-sticky-card",
  });

  const scrollMinHeight = `calc(${Math.max(items.length - 1, 0) * SCROLL_VH_PER_CARD_STEP}vh + ${items.length * CARD_ROW_HEIGHT_REM}rem)`;

  const stickyVars = {
    "--showcase-sticky-top": SERVICES_SHOWCASE_STICKY_TOP,
  } as CSSProperties;

  return (
    <div
      ref={stackRef}
      className="services-showcase-stack pb-8 lg:pb-0"
      style={stickyVars}
    >
      <ul className="flex list-none flex-col gap-8 p-0 lg:hidden">
        {items.map((item) => (
          <li key={item.id}>
            <ServiceCard item={item} assets={assets} />
          </li>
        ))}
      </ul>

      <div className="hidden min-h-0 flex-col lg:flex">
        <ContainerScroll
          className="flex flex-col gap-8"
          style={{ minHeight: scrollMinHeight }}
          aria-label="Services showcase"
        >
          {items.map((item, index) => (
            <CardSticky
              key={item.id}
              index={index + 1}
              incrementY={0}
              incrementZ={1}
              style={{ top: "var(--showcase-sticky-top)" }}
              className="services-showcase-sticky-card"
            >
              <ServiceCard item={item} assets={assets} />
            </CardSticky>
          ))}
        </ContainerScroll>
        <div
          aria-hidden
          className="services-showcase-stack__scroll-tail hidden lg:block"
        />
      </div>
    </div>
  );
}