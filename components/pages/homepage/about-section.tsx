import Image from "next/image";

import { SplitCtaButton } from "@/components/shared/split-cta-button";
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
          />

          <div className="flex w-full min-w-0 flex-col items-center gap-12">
            <div className="relative mx-auto flex w-full min-w-0 max-w-[1028px] flex-col items-center gap-8 px-1">
              <AboutDescriptionReveal
                primary={description.primary}
                secondary={description.secondary}
                leftBadge={leftBadge}
                rightBadge={rightBadge}
              />

              <AboutScrollReveal revealStart={0.52} revealEnd={0.64} className="flex justify-center">
                <SplitCtaButton
                  href={cta.href}
                  label={cta.label}
                  arrowSrc={assets.ctaArrow}
                  buttonBgSrc={assets.ctaButtonBg}
                  labelClassName="text-white"
                />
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