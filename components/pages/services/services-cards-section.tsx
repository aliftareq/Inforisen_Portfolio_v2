import { servicesPageData } from "@/data/services/page";

import { ServiceCard } from "./service-card";
import { ServicesShowcaseStack } from "./services-showcase-stack";
import "@/styles/services-showcase.css";

export function ServicesCardsSection() {
  const { cards } = servicesPageData;

  return (
    <section className="w-full bg-white py-16 lg:py-[100px]">
      <div className="info_container flex flex-col gap-8 lg:gap-16">
        <ServicesShowcaseStack>
          {cards.items.map((item) => (
            <ServiceCard key={item.id} item={item} assets={cards.assets} />
          ))}
        </ServicesShowcaseStack>
      </div>
    </section>
  );
}