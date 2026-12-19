"use client";

import { useCallback, useState } from "react";

import type { ServicesBenefitsData } from "@/types/services/page";

import { ServicesBenefitCard } from "./services-benefit-card";

type ServicesBenefitsCardsProps = {
  cards: ServicesBenefitsData["cards"];
};

export function ServicesBenefitsCards({ cards }: ServicesBenefitsCardsProps) {
  const [activeTitle, setActiveTitle] = useState<string | null>(null);

  const handleToggle = useCallback((title: string) => {
    if (!window.matchMedia("(max-width: 1023px)").matches) return;
    setActiveTitle((current) => (current === title ? null : title));
  }, []);

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      {cards.map((card) => (
        <ServicesBenefitCard
          key={card.title}
          title={card.title}
          description={card.description}
          iconSrc={card.iconSrc}
          active={activeTitle === card.title}
          onToggle={() => handleToggle(card.title)}
        />
      ))}
    </div>
  );
}