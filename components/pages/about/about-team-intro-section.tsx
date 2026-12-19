import Image from "next/image";

import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { TextAnimate } from "@/components/ui/text-animate";
import { NumberTicker } from "@/components/ui/number-ticker";
import { aboutPageData } from "@/data/about/page";
import { cn } from "@/lib/utils";

function parseStatValue(display: string): {
  value: number;
  suffix: string;
  decimalPlaces: number;
} {
  const match = display.match(/^([\d.]+)(.*)$/);
  if (!match) {
    return { value: 0, suffix: display, decimalPlaces: 0 };
  }

  const numericPart = match[1];
  const fraction = numericPart.includes(".")
    ? (numericPart.split(".")[1]?.length ?? 0)
    : 0;

  return {
    value: Number(numericPart),
    suffix: match[2],
    decimalPlaces: fraction,
  };
}

export function AboutTeamIntroSection() {
  const { teamIntro } = aboutPageData;
  const { statementPrimary, statementSecondary, cta, stats, assets } = teamIntro;

  return (
    <section className="w-full bg-white py-10 lg:py-[100px]">
      <div className="info_container flex flex-col items-center gap-8 lg:gap-[48px]">
        <div className="flex max-w-[1011px] flex-col items-center gap-[34px] text-center">
          <p className="text-center font-sans text-[1.125rem] leading-[1.3] font-headline text-black [font-feature-settings:'liga'_off,'clig'_off] lg:text-[2.125rem]">
            <TextAnimate effect="highlight" by="word" duration={3.2} delay={0.15}>
              {`${statementPrimary}${statementSecondary}`}
            </TextAnimate>
          </p>
          <ScrollReveal delay={0.12} duration={0.75} offsetY={20}>
            <SplitCtaButton href={cta.href} label={cta.label} />
          </ScrollReveal>
        </div>

        <div className="grid w-full max-w-[1320px] grid-cols-1 items-end gap-4 lg:grid-cols-3">
          {stats.map((stat, index) => {
            const { value, suffix, decimalPlaces } = parseStatValue(stat.value);
            const valueAtBottom = stat.valuePlacement === "bottom";
            const indexAtBottom = stat.indexPlacement === "bottom";

            const indexLabel = (
              <p className="shrink-0 text-right text-base font-headline text-[#222e48]">
                {stat.index}
              </p>
            );

            return (
              <ScrollReveal
                key={stat.id}
                className={cn(
                  "relative flex flex-col rounded-3xl p-6 max-lg:mt-0",
                  stat.heightClass,
                  stat.offsetClass,
                  (valueAtBottom || indexAtBottom) && "justify-between",
                )}
                style={{ backgroundColor: stat.background }}
                delay={index * 0.11}
                duration={0.7}
                offsetY={36}
              >
                {!indexAtBottom ? indexLabel : null}

                <div
                  className={cn(
                    "flex flex-col gap-3",
                    valueAtBottom && "mt-auto",
                  )}
                >
                  <p className="font-sans text-[48px] leading-[1.1] font-headline text-black [font-feature-settings:'liga'_off,'clig'_off]">
                    <NumberTicker
                      value={value}
                      suffix={suffix}
                      decimalPlaces={decimalPlaces}
                      delay={index * 0.11 + 0.35}
                      className="font-sans font-headline tracking-normal"
                    />
                  </p>
                  <p className="text-base leading-[1.35] text-[#13203b]">
                    {stat.label}
                  </p>
                </div>

                {indexAtBottom ? indexLabel : null}

                {stat.thumbnailSrc ? (
                  <div className="absolute bottom-6 left-6 h-[83px] w-[182px] overflow-hidden rounded-[12px] bg-white lg:h-[83px] lg:w-[182px]">
                    <Image
                      src={stat.thumbnailSrc}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="182px"
                    />
                  </div>
                ) : null}
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}