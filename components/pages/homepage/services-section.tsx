import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";
import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { ServicesFeaturedPanel } from "@/components/pages/homepage/services-featured-panel";
import { ServicesMarquee } from "@/components/pages/homepage/services-marquee";
import { servicesData } from "@/data/home/services";
import { SERVICES_SECTION_PIN_CLASS } from "@/lib/home/services-scroll";
import { cn } from "@/lib/utils";

type ServicesSectionProps = {
  className?: string;
};

export function ServicesSection({ className }: ServicesSectionProps) {
  const {
    header,
    headline,
    description,
    featuredServices,
    marquee,
    exploreCta,
    assets,
  } = servicesData;

  return (
    <SectionScrollProvider
      pin
      pinHeightClass={SERVICES_SECTION_PIN_CLASS}
      pinStickyClassName="max-lg:static max-lg:min-h-0 lg:sticky lg:top-0 flex min-h-svh w-full flex-col justify-start bg-white text-[#222e48]"
      className={cn("relative w-full bg-white text-[#222e48]", className)}
      aria-labelledby="services-section-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col items-center gap-12 overflow-x-clip pt-10 pb-12 lg:pt-11">
        <div className="flex w-full min-w-0 flex-col gap-12 lg:gap-16">
          <div className="flex w-full min-w-0 flex-col gap-8 lg:gap-[34px]">
            <SectionMetaRow
              header={header}
              sectionLineSrc={assets.sectionLine}
              titleId="services-section-title"
            />

            <div className="flex w-full min-w-0 flex-col items-start justify-between gap-8 lg:flex-row lg:gap-10">
              <h2 className="text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-headline text-black lg:whitespace-nowrap">
                {headline.lineOne}
                <br />
                <HeadingScriptAccent>
                {headline.accent}
              </HeadingScriptAccent>
              </h2>
              <p className="max-w-[556px] text-base leading-[1.35] font-normal text-[#222e48]">
                {description}
              </p>
            </div>
          </div>

          <ServicesFeaturedPanel services={featuredServices} />
        </div>
      </div>

      <ServicesMarquee
        phrase={marquee.phrase}
        repeatCount={marquee.repeatCount}
        ideaSparkleSrc={assets.ideaSparkle}
      />

      <div className="info_container flex w-full min-w-0 flex-col items-center overflow-x-clip pb-[100px] pt-12">
        <div className="flex w-full justify-center">
          <SplitCtaButton href={exploreCta.href} label={exploreCta.label} />
        </div>
      </div>
    </SectionScrollProvider>
  );
}