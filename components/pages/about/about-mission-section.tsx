import Image from "next/image";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";
import { SectionMetaAccent } from "@/components/shared/section-meta-accent";

import { AboutMissionGallery } from "@/components/pages/about/about-mission-gallery";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { aboutPageData } from "@/data/about/page";

import "@/styles/about-mission.css";

export function AboutMissionSection() {
  const { mission } = aboutPageData;
  const { header, headline, description, cta, wordmark, gallery } = mission;

  return (
    <section className="about-mission__section w-full bg-white px-[20px] py-10 lg:py-12">
      <div
        className="about-mission__panel w-full overflow-hidden rounded-[32px] bg-black py-12 sm:rounded-[40px] lg:mx-auto lg:h-[59.375rem] lg:max-w-[117.5rem] lg:rounded-[48px] lg:py-0"
        data-bottom-nav-surface="dark"
      >
        <div className="info_container relative lg:h-full lg:min-h-0">
          <div className="about-mission__layout relative">
            <div className="about-mission__copy flex w-full min-w-0 max-w-[608px] flex-col justify-between gap-10 lg:h-full lg:min-h-0 lg:justify-start lg:gap-[300px] lg:pt-[100px]">
              <div className="flex flex-col gap-8 lg:gap-16">
                <div className="flex flex-col gap-7">
                  <div className="flex items-center gap-3">
                    <SectionMetaAccent />
                    <div className="flex flex-col items-start gap-1">
                      <span className="text-sm font-headline text-white">
                        {header.index}
                      </span>
                      <span className="section-meta-title about-mission__meta-title">
                        {header.title}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-[18px]">
                    <h2 className="section-headline-size-md font-sans leading-[1.1] font-headline text-white">
                      {headline.prefix}
                      <HeadingScriptAccent>
                        {headline.accent}
                      </HeadingScriptAccent>
                    </h2>
                    <p className="max-w-[608px] text-base leading-[1.35] text-[#dfe0e4]">
                      {description}
                    </p>
                  </div>
                </div>

                <SplitCtaButton
                  href={cta.href}
                  label={cta.label}
                  variant={cta.variant}
                  className="max-w-full shrink-0 sm:max-w-none"
                />
              </div>

              <div className="flex w-full flex-nowrap items-center justify-center gap-2.5 sm:gap-3 lg:w-auto lg:flex-wrap lg:justify-start">
                <span className="shrink-0 whitespace-nowrap text-[clamp(1.875rem,8vw,2.5rem)] leading-[1.1] font-headline text-white lg:text-[clamp(1.625rem,6.5vw,80px)]">
                  {wordmark.before}
                </span>
                <span className="relative h-[52px] w-[130px] shrink-0 overflow-hidden rounded-[26px] border-[4px] border-white sm:h-[56px] sm:w-[140px] sm:rounded-[28px] sm:border-[5px] lg:h-[71px] lg:w-[178px] lg:rounded-[35px] lg:border-[6px]">
                  <Image
                    src={wordmark.photoSrc}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="178px"
                  />
                  <span className="absolute inset-0 bg-black/20" aria-hidden />
                </span>
                <span className="shrink-0 whitespace-nowrap text-[clamp(1.875rem,8vw,2.5rem)] leading-[1.1] font-headline text-white lg:text-[clamp(1.625rem,6.5vw,80px)]">
                  {wordmark.after}
                </span>
              </div>
            </div>

            <AboutMissionGallery gallery={gallery} />
          </div>
        </div>
      </div>
    </section>
  );
}