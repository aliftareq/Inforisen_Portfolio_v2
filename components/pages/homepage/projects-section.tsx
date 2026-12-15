import Image from "next/image";

import { SplitCtaButton } from "@/components/shared/split-cta-button";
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
                <SplitCtaButton href={cta.href} label={cta.label} variant="white" />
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