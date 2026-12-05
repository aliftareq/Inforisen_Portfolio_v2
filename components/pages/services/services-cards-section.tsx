import { servicesPageData } from "@/data/services/page";

import { ServiceCard } from "./service-card";

export function ServicesCardsSection() {
  const { cards } = servicesPageData;

  return (
    <section className="w-full bg-white py-16 lg:py-[100px]">
      <div className="info_container flex flex-col gap-8 lg:gap-16">
        {cards.items.map((item) => (
          <ServiceCard key={item.id} item={item} assets={cards.assets} />
        ))}
      </div>
    </section>
  );
}