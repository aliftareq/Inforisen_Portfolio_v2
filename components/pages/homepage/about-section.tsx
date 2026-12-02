import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { aboutData } from "@/data/home/about";
import { AboutDescriptionReveal } from "@/components/pages/homepage/about-description-reveal";
import { AboutScrollReveal } from "@/components/pages/homepage/about-scroll-reveal";
import { AboutStatsColumnSlide } from "@/components/pages/homepage/about-stats-column-slide";
import { AboutStatSurfaceReveal } from "@/components/pages/homepage/about-stat-surface-reveal";
import { AboutPinChromeDim } from "@/components/pages/homepage/about-pin-chrome-dim";
import { AboutTeamPhotoExpand } from "@/components/pages/homepage/about-team-photo-expand";
import { AboutPhotoGrowProvider } from "@/providers/about-photo-grow";
import {
  ABOUT_STATS_REVEAL_END,
  ABOUT_STATS_REVEAL_START,
} from "@/lib/home/about-stat-reveal";
import { cn } from "@/lib/utils";

type AboutSectionProps = {
  className?: string;
};

export function AboutSection({ className }: AboutSectionProps) {
  const { header, description, floatingBadges, cta, stats, assets } = aboutData;
  const [leftBadge, rightBadge] = floatingBadges;

  return (
    <SectionScrollProvider
      pin
      pinHeightClass="h-[1200vh]"
      className={cn("relative w-full bg-white", className)}
      aria-labelledby="about-section-title"
    >
      <AboutPhotoGrowProvider>
        <AboutPinChromeDim className="info_container flex w-full min-w-0 flex-col gap-12 overflow-x-clip pb-12 lg:pb-16">
          <SectionMetaRow
            header={header}
            sectionLineSrc={assets.sectionLine}
            titleId="about-section-title"
            className="relative z-20"
          />

          <div className="flex w-full min-w-0 flex-col items-center gap-12">
            <div className="relative z-20 mx-auto flex w-full min-w-0 max-w-[1028px] flex-col items-center gap-8 px-1">
              <AboutDescriptionReveal
                primary={description.primary}
                secondary={description.secondary}
                leftBadge={leftBadge}
                rightBadge={rightBadge}
              />

              <AboutScrollReveal revealStart={0.52} revealEnd={0.64} className="flex justify-center">
                <LinkTo
                  href={cta.href}
                  className="relative inline-grid h-[52px] grid-cols-[max-content_max-content] place-items-start leading-none"
                >
                  <span className="relative col-1 row-1 h-[52px] w-[64.628px]">
                    <span className="absolute inset-[-11.54%_-19.68%_-34.62%_-18.57%]">
                      <Image
                        src={assets.ctaArrow}
                        alt=""
                        width={65}
                        height={52}
                        className="block size-full max-w-none"
                      />
                    </span>
                  </span>
                  <span className="relative col-1 row-1 ml-[51.32px] h-[52px] w-[178.678px]">
                    <span className="absolute top-0 left-[2.68px] flex h-[52px] w-[176px] items-center justify-center">
                      <span className="pointer-events-none absolute inset-[-11.54%_-6.82%_-34.62%_-5.36%]">
                        <Image
                          src={assets.ctaButtonBg}
                          alt=""
                          width={176}
                          height={52}
                          className="block size-full max-w-none"
                        />
                      </span>
                      <span className="relative z-10 whitespace-nowrap text-base leading-[1.5] font-medium text-white">
                        {cta.label}
                      </span>
                    </span>
                  </span>
                </LinkTo>
              </AboutScrollReveal>
            </div>

            <div className="relative z-[1] flex w-full min-w-0 flex-col items-center gap-10 overflow-visible xl:flex-row xl:items-center xl:justify-between xl:gap-0">
              <AboutStatsColumnSlide
                direction="left"
                className="flex shrink-0 flex-wrap items-center justify-center gap-8 xl:flex-nowrap xl:justify-start xl:gap-[74px]"
              >
                {stats.left.map((stat, index) => (
                  <AboutStatSurfaceReveal
                    key={`${stat.value}-left-${index}`}
                    stat={stat}
                    revealStart={ABOUT_STATS_REVEAL_START}
                    revealEnd={ABOUT_STATS_REVEAL_END}
                  />
                ))}
              </AboutStatsColumnSlide>

              <AboutTeamPhotoExpand
                videoSrc={assets.teamVideo}
                posterSrc={assets.teamPhoto}
                alt="Presenter in a mustard sweater — Inforisen team"
              />

              <AboutStatsColumnSlide
                direction="right"
                className="flex shrink-0 flex-wrap items-center justify-center gap-8 xl:flex-nowrap xl:justify-end xl:gap-[74px]"
              >
                {stats.right.map((stat, index) => (
                  <AboutStatSurfaceReveal
                    key={`${stat.value}-right-${index}`}
                    stat={stat}
                    revealStart={ABOUT_STATS_REVEAL_START}
                    revealEnd={ABOUT_STATS_REVEAL_END}
                  />
                ))}
              </AboutStatsColumnSlide>
            </div>
          </div>
        </AboutPinChromeDim>
      </AboutPhotoGrowProvider>
    </SectionScrollProvider>
  );
}