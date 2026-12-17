import Image from "next/image";

import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { servicesPageData } from "@/data/services/page";

import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";
import { SplitCtaButton } from "@/components/shared/split-cta-button";

import { ServicesProjectsStack } from "./services-projects-stack";

export function ServicesProjectsSection() {
  const { projects } = servicesPageData;
  const { header, headline, description, items, assets } = projects;

  return (
    <section className="w-full bg-white px-3 py-8 lg:px-[15px] lg:py-0">
      <SectionScrollProvider
        className="w-full rounded-[34px] bg-black py-16 text-white lg:py-[100px]"
        aria-labelledby="services-projects-title"
      >
        <div className="info_container flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:gap-[34px]">
            <SectionMetaRow
              header={header}
              sectionLineSrc={assets.sectionLine}
              titleId="services-projects-title"
              borderClassName="border-[#4f586d]"
              indexClassName="text-white"
              titleClassName="text-brand"
              tagClassName="text-white"
            />

            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:gap-10">
              <h2 className="max-w-[508px] text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-headline">
                <span className="block whitespace-nowrap">{headline.lineOne}</span>
                <HeadingScriptAccent className="block">
                  {headline.accent}
                </HeadingScriptAccent>
              </h2>
              <p className="max-w-[556px] text-base leading-[1.35] text-white">
                {description}
              </p>
            </div>
          </div>

          <ServicesProjectsStack>
            {items.map((project, index) => (
              <li
                key={`${project.title}-${index}`}
                className="stacking-cards__card flex flex-col gap-6 rounded-3xl bg-[#171717] p-6 lg:flex-row lg:items-stretch lg:justify-between"
              >
                <div className="relative h-[220px] w-full shrink-0 overflow-hidden rounded-2xl bg-[#323232] lg:h-[390px] lg:max-w-[640px]">
                  <Image
                    src={project.imageSrc}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 640px"
                  />
                </div>

                <div className="flex min-h-[200px] flex-1 flex-col justify-between lg:h-[390px] lg:min-h-[390px] lg:max-w-[540px] lg:py-0">
                  <div className="flex flex-col gap-[18px] lg:pt-3">
                    <h3 className="text-[clamp(1.75rem,3vw,40px)] leading-[1.2] font-headline">
                      {project.title}
                    </h3>
                    <p className="max-w-[433px] text-base leading-[1.5] text-white">
                      {project.description}
                    </p>
                  </div>
                  <SplitCtaButton
                    href={project.href}
                    label={project.ctaLabel}
                    variant="white"
                  />
                </div>
              </li>
            ))}
          </ServicesProjectsStack>
        </div>
      </SectionScrollProvider>
    </section>
  );
}