import Image from "next/image";

import { AboutMissionGallery } from "@/components/pages/about/about-mission-gallery";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { aboutPageData } from "@/data/about/page";

import "@/styles/about-mission.css";

export function AboutMissionSection() {
  const { mission } = aboutPageData;
  const { header, headline, description, cta, wordmark, gallery, assets } =
    mission;

  return (
    <section className="w-full bg-white px-3 py-10 lg:px-5 lg:py-12">
      <div className="mx-auto max-w-[1880px] overflow-hidden rounded-[48px] bg-black">
        <div className="info_container flex flex-col gap-10 py-12 lg:flex-row lg:items-stretch lg:gap-6 lg:py-[100px]">
          <div className="flex w-full max-w-[608px] flex-col justify-between gap-16 lg:gap-[300px]">
            <div className="flex flex-col gap-16">
              <div className="flex flex-col gap-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-[41px] w-0 items-center justify-center">
                    <span className="relative block h-0 w-[41px] rotate-90">
                      <Image
                        src={assets.sectionLine}
                        alt=""
                        width={41}
                        height={2}
                        className="block size-full max-w-none"
                      />
                    </span>
                  </span>
                  <div className="flex flex-col items-start gap-1">
                    <span className="text-sm font-[510] text-white">
                      {header.index}
                    </span>
                    <span className="text-base font-[510] text-[#1687ff]">
                      {header.title}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-[18px]">
                  <h2 className="text-[clamp(2.25rem,5vw,48px)] leading-[1.1] font-[510] text-white">
                    {headline.prefix}
                    <span className="font-script text-brand not-italic">
                      {headline.accent}
                    </span>
                  </h2>
                  <p className="max-w-[608px] text-base leading-[1.35] text-[#dfe0e4]">
                    {description}
                  </p>
                </div>
              </div>

              <SplitCtaButton
                href={cta.href}
                label={cta.label}
                arrowSrc={assets.ctaArrow}
                buttonBgSrc={assets.ctaButtonBg}
                labelClassName="text-black"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[clamp(3rem,8vw,80px)] leading-[1.1] font-[510] text-white">
                {wordmark.before}
              </span>
              <span className="relative h-[71px] w-[178px] overflow-hidden rounded-[35px] border-[6px] border-white">
                <Image
                  src={wordmark.photoSrc}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="178px"
                />
                <span className="absolute inset-0 bg-black/20" aria-hidden />
              </span>
              <span className="text-[clamp(3rem,8vw,80px)] leading-[1.1] font-[510] text-white">
                {wordmark.after}
              </span>
            </div>
          </div>

          <AboutMissionGallery gallery={gallery} />
        </div>
      </div>
    </section>
  );
}