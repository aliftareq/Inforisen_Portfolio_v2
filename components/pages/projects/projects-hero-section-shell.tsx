"use client";

import Image from "next/image";
import { useInView } from "motion/react";
import { useRef } from "react";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";

import { ProjectsHeroBackground } from "@/components/pages/projects/projects-hero-background";
import { ServicesHeroContentReveal } from "@/components/pages/services/services-hero-content-reveal";
import { LinkTo } from "@/components/shared/link-to";
import { projectsPageData } from "@/data/projects/page";

export function ProjectsHeroSectionShell() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const { hero } = projectsPageData;
  const { breadcrumb, headline, description, assets } = hero;

  return (
    <section
      ref={sectionRef}
      className="relative isolate w-full overflow-hidden bg-[#f5f5f5]"
      style={{
        height: 920,
        backgroundImage:
          "linear-gradient(180deg, rgba(244, 244, 245, 0.35) 42.693%, rgba(155, 203, 255, 0.35) 100%), linear-gradient(90deg, rgb(245, 245, 245) 0%, rgb(245, 245, 245) 100%)",
      }}
    >
      <ProjectsHeroBackground assets={assets} />

      <ServicesHeroContentReveal
        active={inView}
        className="relative z-10 mx-auto flex w-full max-w-[812px] flex-col items-center px-4 pt-[158px]"
      >
        <div className="flex w-full flex-col items-center gap-[18px]">
          <div className="pointer-events-auto rounded-lg bg-white px-4 py-2">
            <div className="flex items-center gap-1 text-base font-medium leading-[1.35]">
              <LinkTo href={breadcrumb.homeHref} className="text-[#888e9c]">
                Home
              </LinkTo>
              <span className="flex size-4 shrink-0 items-center justify-center">
                <Image
                  src={assets.breadcrumbArrow}
                  alt=""
                  width={9}
                  height={5}
                  className="-rotate-90"
                />
              </span>
              <span className="text-brand">{breadcrumb.currentLabel}</span>
            </div>
          </div>

          <div className="flex w-full flex-col items-center gap-4">
            <h1 className="w-full text-center text-[clamp(2rem,5vw,54px)] font-semibold leading-[1.3] text-black">
              {headline.prefix}{" "}
              <HeadingScriptAccent>
              {headline.accentPart}
            </HeadingScriptAccent>
            </h1>
            <p className="max-w-[763px] text-center text-base font-medium leading-[1.35] text-[#343e56]">
              {description}
            </p>
          </div>
        </div>
      </ServicesHeroContentReveal>
    </section>
  );
}