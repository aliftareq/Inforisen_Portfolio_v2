import Image from "next/image";

import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { servicesPageData } from "@/data/services/page";
import { cn } from "@/lib/utils";

import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";
import { SplitCtaButton } from "@/components/shared/split-cta-button";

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
              sectionLineSrc={assets.sectionLine}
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
              <article
                key={card.title}
                className={cn(
                  "group relative min-h-[340px] overflow-hidden rounded-3xl border border-[#e6f1ff] bg-[#f4f8ff]",
                  "transition-[border-color] duration-500 ease-out group-hover:border-transparent",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-0 origin-top scale-y-0",
                    "[background:linear-gradient(180deg,#033064_8.35%,#7cbbff_81.14%)]",
                    "transition-transform duration-500 ease-out will-change-transform",
                    "group-hover:scale-y-100 motion-reduce:transition-none motion-reduce:group-hover:scale-y-100",
                  )}
                />
                <div className="relative z-10 flex min-h-[340px] flex-col items-center justify-center p-8 text-center">
                  <BenefitCardIcon src={card.iconSrc} className="mb-6" />
                  <h3 className="mb-3 text-2xl font-headline leading-[1.25] text-black transition-colors duration-500 ease-out group-hover:text-white">
                    {card.title}
                  </h3>
                  <p className="max-w-[492px] text-base leading-[1.35] text-[#343e56] transition-colors duration-500 ease-out group-hover:text-white">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SectionScrollProvider>
  );
}

function BenefitCardIcon({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  return (
    <div className={cn("relative h-[70px] w-[72px]", className)}>
      <Image src={src} alt="" fill className="object-contain" />
    </div>
  );
}