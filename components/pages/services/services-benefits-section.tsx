import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { servicesPageData } from "@/data/services/page";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";
import { SplitCtaButton } from "@/components/shared/split-cta-button";

import { ServicesBenefitCard } from "./services-benefit-card";

export function ServicesBenefitsSection() {
  const { benefits } = servicesPageData;
  const { header, headline, description, cta, cards, assets } = benefits;

  return (
    <SectionScrollProvider
      className="w-full bg-white text-[#222e48]"
      aria-labelledby="services-benefits-title"
    >
      <section className="py-16 lg:py-[100px]">
        <div className="info_container flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:gap-[34px]">
            <SectionMetaRow
              header={header}
              titleId="services-benefits-title"
            />

            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <h2 className="max-w-[627px] text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-headline text-black">
                <span className="block whitespace-nowrap">{headline.lineOne}</span>
                <HeadingScriptAccent className="block">
                  {headline.accent}
                </HeadingScriptAccent>
              </h2>
              <div className="flex max-w-[556px] flex-col gap-6">
                <p className="text-base leading-[1.35] text-[#222e48]">
                  {description}
                </p>
                <SplitCtaButton href={cta.href} label={cta.label} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {cards.map((card) => (
              <ServicesBenefitCard
                key={card.title}
                title={card.title}
                description={card.description}
                iconSrc={card.iconSrc}
              />
            ))}
          </div>
        </div>
      </section>
    </SectionScrollProvider>
  );
}