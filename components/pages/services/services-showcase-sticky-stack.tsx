"use client";

import { useRef, type CSSProperties } from "react";

import { CardSticky, ContainerScroll } from "@/components/ui/cards-stack";
import { useStackingCardsScroll } from "@/hooks/use-stacking-cards-scroll";
import type { ServicesCardsData } from "@/types/services/page";

import { ServiceCard } from "./service-card";

import "@/styles/services-showcase.css";

/** Extra scroll between sticky handoffs (cards already define height in flow) */
const SCROLL_VH_PER_CARD_STEP = 12;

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
    cardSelector: ".services-showcase-sticky-card__scale",
    lgOnly: false,
  });

  const scrollMinHeight =
    items.length <= 1
      ? undefined
      : `calc(${Math.max(items.length - 1, 0) * SCROLL_VH_PER_CARD_STEP}vh)`;

  const stackVars: CSSProperties | undefined = scrollMinHeight
    ? ({ "--showcase-scroll-min": scrollMinHeight } as CSSProperties)
    : undefined;

  return (
    <div
      ref={stackRef}
      className="services-showcase-stack pb-8 lg:pb-0"
      style={stackVars}
    >
      <ContainerScroll
        className="services-showcase-stack__scroll flex flex-col gap-8"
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
            <div className="services-showcase-sticky-card__scale">
              <ServiceCard item={item} assets={assets} />
            </div>
          </CardSticky>
        ))}
      </ContainerScroll>
    </div>
  );
}