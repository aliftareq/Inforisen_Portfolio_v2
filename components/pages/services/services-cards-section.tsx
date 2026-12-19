import { servicesPageData } from "@/data/services/page";

import { ServicesShowcaseStickyStack } from "./services-showcase-sticky-stack";

export function ServicesCardsSection() {
  const { cards } = servicesPageData;

  return (
    <section className="w-full overflow-x-clip bg-white py-16 lg:py-[100px]">
      <div className="info_container flex w-full min-w-0 flex-col gap-8 lg:gap-16">
        <ServicesShowcaseStickyStack items={cards.items} assets={cards.assets} />
      </div>
    </section>
  );
}