import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { servicesPageData } from "@/data/services/page";
import type { ServicesHeroPill } from "@/types/services/page";

const FIGMA_W = 1920;
const FIGMA_H = 920;

export function ServicesHeroSection() {
  const { hero } = servicesPageData;
  const { breadcrumb, headline, description, cta, pills, assets } = hero;

  return (
    <section
      className="relative w-full overflow-hidden bg-[#f5f5f5]"
      style={{
        height: FIGMA_H,
        backgroundImage:
          "linear-gradient(180deg, rgba(244, 244, 245, 0.35) 42.69%, rgba(155, 203, 255, 0.35) 100%)",
      }}
    >
      {/* Figma Frame 2147243688 — fixed 1920×920 artboard, centered */}
      <div className="pointer-events-none absolute top-0 left-1/2 isolate h-full w-[1920px] max-w-none -translate-x-1/2">
        <div className="absolute inset-0 z-0">
          <HeroSkyEllipses src={assets.skyEllipses} />
        </div>

        <div className="absolute inset-0 z-[1] overflow-hidden">
          <Image
            src={assets.heroBackground}
            alt=""
            width={FIGMA_W}
            height={FIGMA_H}
            className="absolute top-0 left-0 h-[84.85%] w-full max-w-none object-cover object-top"
            priority
          />
        </div>

        <HeroPillsLayer pills={pills} />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[812px] flex-col items-center gap-12 pt-[153px]">
        <div className="flex w-full flex-col items-center gap-[18px]">
          <div className="rounded-lg bg-white px-4 py-2">
            <div className="flex items-center gap-1 text-base font-[510] leading-[1.35]">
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
            <h1 className="w-full max-w-[620px] text-center text-[54px] font-semibold leading-[1.3] text-black max-lg:text-[clamp(2rem,5vw,54px)]">
              {headline.prefix}{" "}
              {headline.accentParts.map((part, index) => (
                <span key={part}>
                  <span className="font-script text-brand font-normal not-italic">
                    {part}
                  </span>
                  {index < headline.accentParts.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
            <p className="max-w-[796px] text-center text-base font-[510] leading-[1.35] text-[#343e56]">
              {description}
            </p>
          </div>
        </div>

        <SplitCtaButton
          href={cta.href}
          label={cta.label}
          arrowSrc={assets.ctaArrow}
          buttonBgSrc={assets.ctaButtonBg}
          labelClassName="text-white"
        />
      </div>

      <MobileHeroPills pills={pills} />
    </section>
  );
}

function HeroSkyEllipses({ src }: { src: string }) {
  return (
    <div
      className="pointer-events-none absolute top-[-736px] left-1/2 h-[1025px] w-[2500px] max-w-none -translate-x-1/2"
      aria-hidden
    >
      <div className="absolute inset-[-28%_-11.5%] -scale-y-100">
        <Image src={src} alt="" width={2500} height={1025} className="size-full max-w-none" priority />
      </div>
    </div>
  );
}

function HeroPillsLayer({ pills }: { pills: ServicesHeroPill[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[3] hidden lg:block">
      {pills.map((pill) => (
        <div
          key={pill.label}
          className="pointer-events-auto absolute -translate-x-1/2"
          style={{
            left: `calc(50% + ${pill.offsetX}px)`,
            top: pill.topPx,
          }}
        >
          <HeroServicePill rotationDeg={pill.rotationDeg} label={pill.label} />
        </div>
      ))}
    </div>
  );
}

function MobileHeroPills({ pills }: { pills: ServicesHeroPill[] }) {
  return (
    <div className="relative z-10 mx-auto mt-4 flex flex-wrap justify-center gap-2 px-4 pb-8 lg:hidden">
      {pills.map((pill) => (
        <span
          key={pill.label}
          className="inline-flex h-11 items-center rounded-full bg-white/65 px-4 text-sm font-[510] text-[#13203b] shadow-[0px_0.9px_1px_rgba(101,76,255,0.04)] backdrop-blur-[30px]"
        >
          {pill.label}
        </span>
      ))}
    </div>
  );
}

function HeroServicePill({
  label,
  rotationDeg = 0,
}: {
  label: string;
  rotationDeg?: number;
}) {
  const inner = (
    <span className="inline-flex h-[54px] items-center justify-center whitespace-nowrap rounded-full bg-white/65 px-[26px] py-2 text-lg font-[510] leading-[1.3] text-[#13203b] shadow-[0px_0.9px_1px_rgba(101,76,255,0.04)] backdrop-blur-[30px]">
      {label}
    </span>
  );

  if (!rotationDeg) return inner;

  return (
    <div className="flex items-center justify-center" style={{ transform: `rotate(${rotationDeg}deg)` }}>
      {inner}
    </div>
  );
}