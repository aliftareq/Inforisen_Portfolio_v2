import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import { aboutData } from "@/data/home/about";
import type { AboutFloatingBadge, AboutStat } from "@/types/home/about";
import { cn } from "@/lib/utils";

type AboutSectionProps = {
  className?: string;
};

function AboutStatBlock({ stat }: { stat: AboutStat }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <p className="text-[64px] leading-[0.9] font-[510] text-black/40">{stat.value}</p>
      <p className="max-w-[12rem] text-base leading-[1.35] font-[510] text-black">
        {stat.label}
      </p>
    </div>
  );
}

function FloatingBadge({ badge, className }: { badge: AboutFloatingBadge; className?: string }) {
  return (
    <LinkTo
      href={badge.href}
      className={cn(
        "absolute z-10 rounded-full px-5 py-2 text-sm leading-[1.35] font-[510] text-white whitespace-nowrap shadow-sm transition-opacity hover:opacity-90",
        className,
      )}
      style={{
        backgroundColor: badge.backgroundColor,
        transform: `rotate(${badge.rotationDeg}deg)`,
      }}
    >
      {badge.label}
    </LinkTo>
  );
}

export function AboutSection({ className }: AboutSectionProps) {
  const { header, description, floatingBadges, cta, stats, assets } = aboutData;
  const [leftBadge, rightBadge] = floatingBadges;

  return (
    <section
      className={cn("relative w-full bg-white", className)}
      aria-labelledby="about-section-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col gap-12 overflow-x-clip py-20">
        {/* 26086:32183 — section meta row */}
        <div className="flex w-full min-w-0 flex-wrap items-end justify-between gap-4 border-b border-dashed border-[#c1c4cc] pb-4">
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
              <span className="text-sm leading-[1.35] font-[510] text-[#4f586d]">
                {header.index}
              </span>
              <span
                id="about-section-title"
                className="text-base leading-[1.35] font-[510] text-brand"
              >
                {header.title}
              </span>
            </div>
          </div>
          <p className="text-base leading-[1.35] font-[510] text-black whitespace-nowrap">
            {header.tag}
          </p>
        </div>

        <div className="flex w-full min-w-0 flex-col items-center gap-12">
          {/* 26086:32183 — copy + CTA (max 1028 inside 1320 info column) */}
          <div className="relative mx-auto w-full min-w-0 max-w-[1028px] overflow-x-clip px-1">
            <p className="mx-auto max-w-full text-center text-xl leading-[1.5] font-semibold text-[#222e48] sm:text-2xl lg:text-[32px]">
              {description.primary}
              <span className="text-[#222e48]/40">{description.secondary}</span>
            </p>

            <FloatingBadge
              badge={leftBadge}
              className="top-16 left-0 hidden lg:block"
            />
            <FloatingBadge
              badge={rightBadge}
              className="-top-6 right-0 hidden lg:block"
            />

            <div className="mt-8 flex justify-center">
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
            </div>
          </div>

          {/* 26086:32183 — one row: (40% · 99%) · 394×184 · (96% · 8K%) */}
          <div className="flex w-full min-w-0 flex-col items-center gap-10 xl:flex-row xl:items-center xl:justify-between xl:gap-0">
            <div className="flex shrink-0 flex-wrap items-center justify-center gap-8 xl:flex-nowrap xl:justify-start xl:gap-[74px]">
              {stats.left.map((stat) => (
                <AboutStatBlock key={stat.value} stat={stat} />
              ))}
            </div>

            <div className="relative h-[184px] w-full max-w-[394px] shrink-0 overflow-hidden rounded-2xl xl:w-[394px]">
              <Image
                src={assets.teamPhoto}
                alt="Team collaborating during a client workshop"
                fill
                sizes="394px"
                className="object-cover"
              />
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-center gap-8 xl:flex-nowrap xl:justify-end xl:gap-[74px]">
              {stats.right.map((stat) => (
                <AboutStatBlock key={stat.value} stat={stat} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}