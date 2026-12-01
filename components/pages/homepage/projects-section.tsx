import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import { projectsData } from "@/data/home/projects";
import { cn } from "@/lib/utils";

type ProjectsSectionProps = {
  className?: string;
};

export function ProjectsSection({ className }: ProjectsSectionProps) {
  const { header, backgroundHeading, cta, scrollHint, assets } = projectsData;

  return (
    <section
      className={cn("relative w-full bg-black text-white", className)}
      aria-labelledby="projects-section-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col items-center gap-[52px] overflow-x-clip py-20 sm:gap-[84px]">
        <div className="flex w-full min-w-0 flex-col items-center gap-[52px] sm:gap-[84px]">
          {/* 26086:32187 — section meta */}
          <div className="flex w-full min-w-0 flex-wrap items-end justify-between gap-4 border-b border-dashed border-[#4f586d] pb-4">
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
                <span className="text-sm leading-[1.35] font-[510] text-white">
                  {header.index}
                </span>
                <span
                  id="projects-section-title"
                  className="text-base leading-[1.35] font-[510] text-brand"
                >
                  {header.title}
                </span>
              </div>
            </div>
            <p className="text-base leading-[1.35] font-[510] text-white whitespace-nowrap">
              {header.tag}
            </p>
          </div>

          {/* 26086:32194 — background type + hero card */}
          <div className="relative w-full min-w-0">
            <p
              className="pointer-events-none absolute top-[clamp(3rem,18vw,141px)] left-1/2 z-0 w-full -translate-x-1/2 bg-gradient-to-b from-white/[0.26] to-white/[0.03] bg-clip-text text-center text-[clamp(3.5rem,14vw,178px)] leading-[1.1] font-[510] text-transparent whitespace-nowrap select-none"
              aria-hidden
            >
              {backgroundHeading}
            </p>

            <div className="relative z-10 mx-auto mt-0 w-full max-w-[778px]">
              <div className="relative aspect-[778/509] w-full overflow-hidden rounded-[18px] bg-white">
                <Image
                  src={assets.heroPhoto}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 778px"
                  className="object-cover"
                  priority={false}
                />
              </div>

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

        {/* 26086:32207 — scroll hint */}
        <div className="flex flex-col items-center gap-2">
          <div className="relative size-8">
            <Image
              src={assets.scrollMouse}
              alt=""
              width={32}
              height={32}
              className="block size-full max-w-none"
            />
          </div>
          <p className="text-center text-sm leading-[1.35] font-[510] text-[#ebecef] uppercase">
            {scrollHint}
          </p>
        </div>
      </div>
    </section>
  );
}