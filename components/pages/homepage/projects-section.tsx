import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { ProjectsBackgroundHeading } from "@/components/pages/homepage/projects-background-heading";
import { ProjectsScrollHintLabel } from "@/components/pages/homepage/projects-scroll-hint-label";
import { ProjectsScrollHintMouse } from "@/components/pages/homepage/projects-scroll-hint-mouse";
import { ProjectsScrollHintPhase } from "@/components/pages/homepage/projects-scroll-hint-phase";
import { ProjectsHeroCube } from "@/components/pages/homepage/projects-hero-cube";
import { projectsData } from "@/data/home/projects";
import { projectsPinHeightClass } from "@/lib/home/projects-cube";
import { cn } from "@/lib/utils";

type ProjectsSectionProps = {
  className?: string;
};

export function ProjectsSection({ className }: ProjectsSectionProps) {
  const { header, backgroundHeading, cta, scrollHint, heroCubeFaces, assets } =
    projectsData;
  const pinHeight = projectsPinHeightClass(heroCubeFaces.length);

  return (
    <SectionScrollProvider
      pin
      pinHeightClass={pinHeight}
      pinStickyClassName="sticky top-0 flex min-h-svh w-full flex-col justify-start bg-black text-white"
      className={cn("relative w-full bg-black text-white", className)}
      aria-labelledby="projects-section-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col items-center gap-[52px] overflow-x-clip py-20 sm:gap-[84px]">
        <div className="flex w-full min-w-0 flex-col items-center gap-[52px] sm:gap-[84px]">
          <SectionMetaRow
            header={header}
            sectionLineSrc={assets.sectionLine}
            titleId="projects-section-title"
            borderClassName="border-[#4f586d]"
            indexClassName="text-white"
            tagClassName="text-white"
          />

          {/* 26086:32194 — background type + hero card */}
          <div className="relative w-full min-w-0">
            <ProjectsBackgroundHeading text={backgroundHeading} />

            <div className="relative z-10 mx-auto mt-0 w-full max-w-[778px]">
              <ProjectsHeroCube faceSrcs={heroCubeFaces} />

              <div className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 sm:bottom-10">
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
                    <span className="absolute top-0 left-[2.68px] flex h-[52px] w-[164px] items-center justify-center">
                      <span className="pointer-events-none absolute inset-[-11.54%_-7.32%_-34.62%_-5.75%]">
                        <Image
                          src={assets.ctaButtonBg}
                          alt=""
                          width={164}
                          height={52}
                          className="block size-full max-w-none"
                        />
                      </span>
                      <span className="relative z-10 whitespace-nowrap text-base leading-[1.35] font-[510] text-black">
                        {cta.label}
                      </span>
                    </span>
                  </span>
                </LinkTo>
              </div>
            </div>
          </div>
        </div>

        {/* 26086:32207 — scroll hint (visible during cube phase) */}
        <ProjectsScrollHintPhase>
          <ProjectsScrollHintMouse src={assets.scrollMouse} />
          <ProjectsScrollHintLabel text={scrollHint} />
        </ProjectsScrollHintPhase>
      </div>
    </SectionScrollProvider>
  );
}