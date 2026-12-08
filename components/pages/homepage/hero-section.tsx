import Image from "next/image";

import { HeroBackground } from "@/components/pages/homepage/hero-background";
import { HeroFeatureCard } from "@/components/pages/homepage/hero-feature-card";
import { HeroRiseIn, HeroVisionRise } from "@/components/pages/homepage/hero-rise-in";
import { LinkTo } from "@/components/shared/link-to";
import { heroData } from "@/data/home/hero";
import { cn } from "@/lib/utils";

/** Figma frame 26086:33327 — 1920 × 967 */
const FIGMA_W = 1920;
const FIGMA_H = 967;
type HeroSectionProps = {
  className?: string;
};

export function HeroSection({ className }: HeroSectionProps) {
  const { assets, avatars, rating, headline, description, cta, vision, featureCards } =
    heroData;

  const [leftCard, rightCard] = featureCards;

  return (
    <section
      className={cn(
        "relative isolate w-full overflow-x-clip bg-white/95 text-white",
        className,
      )}
    >
      {/* Full-bleed bg / tint / bloom — fills section width, not the 1920 canvas */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <HeroBackground backgroundSrc={assets.backgroundImage} className="size-full" />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[2] bg-black/[0.09]" />
      <div className="pointer-events-none absolute inset-x-0 top-[87%] z-[3] h-[33%] bg-white blur-[100px]" aria-hidden />

      {/*
        Content shell: max 1920 wide; 100cqw scales the Figma canvas to shell width.
        Section height comes from this in-flow aspect box.
      */}
      <div
        className="relative z-[4] mx-auto w-full max-w-[1920px] [container-type:inline-size]"
        style={{ aspectRatio: `${FIGMA_W} / ${FIGMA_H}` }}
      >
        {/* Side blooms aligned to design canvas */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 z-[3] origin-top"
          style={{
            width: FIGMA_W,
            height: FIGMA_H,
            transform: `translateX(-50%) scale(calc(100cqw / ${FIGMA_W}px))`,
          }}
          aria-hidden
        >
          <div className="absolute left-[calc(50%+626.5px)] top-[870px] h-[317px] w-[667px] -translate-x-1/2 bg-white blur-[100px]" />
          <div className="absolute left-[calc(50%+648.5px)] top-[848px] h-[317px] w-[667px] -translate-x-1/2 bg-white blur-[100px]" />
          <div className="absolute left-[calc(50%-798.5px)] top-[870px] h-[317px] w-[639px] -translate-x-1/2 bg-white blur-[100px]" />
        </div>

        {/* 1920 design canvas — content only */}
        <div
          className="absolute top-0 left-1/2 origin-top"
          style={{
            width: FIGMA_W,
            height: FIGMA_H,
            transform: `translateX(-50%) scale(calc(100cqw / ${FIGMA_W}px))`,
          }}
        >
          {/* 26086:33335 — hero content */}
          <div className="pointer-events-none absolute left-1/2 top-0 z-[4] h-[884px] w-[1920px] -translate-x-1/2">
            {/* 26086:33336 — copy + CTA */}
            <div className="absolute left-1/2 top-[155px] z-40 w-[812px] -translate-x-1/2">
              <HeroRiseIn className="flex w-full flex-col items-center gap-12">
              <div className="flex w-full flex-col items-center">
                <div className="flex w-full flex-col items-center gap-6">
                  <div className="flex flex-col items-center gap-[18px]">
                    <div className="flex items-center pr-[14.549px]">
                      {avatars.map((avatar, index) => (
                        <Image
                          key={`${avatar.src}-${index}`}
                          src={avatar.src}
                          alt={avatar.alt}
                          width={35}
                          height={35}
                          className={cn(
                            "size-[34.917px] rounded-[145.488px] border-[2.182px] border-white object-cover shadow-[0_0_17.459px_rgba(0,0,0,0.05)]",
                            index < avatars.length - 1 && "-mr-[14.549px]",
                          )}
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-[4.231px]">
                      <Image
                        src={assets.starIcon}
                        alt=""
                        width={14}
                        height={14}
                        className="size-[14px]"
                      />
                      <p className="text-[12.693px] leading-[16.923px] font-medium text-white">
                        <span>{rating.scoreLabel} </span>
                        <span>{rating.trustLabel}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex w-full flex-col items-end gap-5">
                    <div className="flex w-[812px] flex-col items-center gap-3">
                      <p className="w-full text-center text-[54px] leading-[1.3] font-semibold text-white">
                        {headline.lineOne}
                      </p>
                      <div className="flex items-center gap-4">
                        <p className="text-center text-[54px] leading-[1.3] font-semibold whitespace-nowrap text-white">
                          <span>{headline.ampersand} </span>
                          <span className="font-script font-normal not-italic">
                            {headline.scriptLead}
                          </span>
                        </p>
                        <div className="flex items-center gap-3">
                          <span className="relative size-[84px] shrink-0 overflow-hidden rounded-[144.828px] bg-white shadow-[0_2.897px_2.897px_rgba(0,0,0,0.08)]">
                            <span className="absolute top-[7.24px] left-[calc(50%+2.17px)] flex h-[81.103px] w-[53.586px] -translate-x-1/2 items-center justify-center">
                              <span className="relative block h-[81.103px] w-[53.586px] -scale-y-100 rotate-180">
                                <Image
                                  src={assets.robot}
                                  alt=""
                                  width={54}
                                  height={81}
                                  className="absolute top-[-5.15%] left-0 h-[105.15%] w-[105.24%] max-w-none object-cover"
                                />
                              </span>
                            </span>
                          </span>
                          <p className="font-script text-[54px] leading-[1.3] font-normal not-italic whitespace-nowrap text-white">
                            {headline.scriptTail}
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="w-full text-center text-base leading-[1.35] font-[510] text-white">
                      {description}
                    </p>
                  </div>
                </div>
              </div>

              <LinkTo
                href={cta.href}
                className="pointer-events-auto relative inline-grid h-[52px] w-[247px] shrink-0 grid-cols-[max-content_max-content] place-items-start leading-none"
              >
                <span className="relative col-1 row-1 h-[52px] w-[69.405px]">
                  <span className="absolute inset-[-7.69%_-2.8%_-15.38%_-8.64%]">
                    <Image
                      src={assets.ctaArrow}
                      alt=""
                      width={69}
                      height={52}
                      className="block size-full max-w-none"
                    />
                  </span>
                </span>
                <span className="relative col-1 row-1 ml-[55.12px] h-[52px] w-[191.885px] drop-shadow-[0_2px_3px_rgba(0,0,0,0.16)]">
                  <Image
                    src={assets.ctaButtonBackground}
                    alt=""
                    width={193}
                    height={52}
                    className="absolute h-[52px] w-[193px] max-w-none"
                    style={{ left: "-1.12px" }}
                  />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-base leading-[1.35] font-[510] text-black">
                    {cta.label}
                  </span>
                </span>
              </LinkTo>
              </HeroRiseIn>
            </div>

            {/* 26086:33381 — VISION */}
            <div
              className="pointer-events-none absolute left-[calc(50%-0.3px)] top-[659.19px] z-10 w-max -translate-x-1/2"
              aria-hidden
            >
              <HeroVisionRise className="flex items-center gap-[23.8px]">
                <p className="bg-gradient-to-b from-white from-0% to-white/0 to-[95.455%] bg-clip-text text-[261.805px] leading-[0.84] font-normal whitespace-nowrap text-transparent">
                  {vision.leftText}
                </p>
                <div className="h-[174.933px] w-[380.807px] shrink-0 rounded-[87.467px] border-[20.23px] border-solid border-white bg-white/[0.32]" />
                <p
                  className="bg-clip-text text-[261.805px] leading-[0.84] font-normal whitespace-nowrap text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(180.06deg, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0) 92.308%)",
                  }}
                >
                  {vision.rightText}
                </p>
              </HeroVisionRise>
            </div>

            {/* 26086:33396 — feature cards */}
            <div className="pointer-events-none absolute inset-x-0 top-[547px] z-20 h-[307.379px]">
              <HeroFeatureCard
                title={leftCard.title}
                description={leftCard.description}
                iconSrc={leftCard.iconSrc}
                cardShapeSrc={assets.featureCardShape}
                slideFrom="left"
                className="pointer-events-auto left-[calc(50%-741.72px)] -translate-x-1/2"
              />
              <HeroFeatureCard
                title={rightCard.title}
                description={rightCard.description}
                iconSrc={rightCard.iconSrc}
                mirrored
                cardShapeSrc={assets.featureCardShape}
                slideFrom="right"
                className="pointer-events-auto left-[calc(50%+740.85px)] -translate-x-1/2"
              />
            </div>
          </div>

          {/* 26086:33416 — bottom ellipse fade to white */}
          <div className="pointer-events-none absolute bottom-[-18px] left-1/2 z-[5] h-[115px] w-[2138px] max-w-none -translate-x-1/2">
            <div className="relative size-full">
              <div className="absolute inset-[-86.96%_-4.68%]">
                <Image
                  src={assets.bottomGlow}
                  alt=""
                  width={2338}
                  height={315}
                  className="block size-full max-w-none"
                  sizes="(min-width: 1920px) 2138px, 100vw"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}