import Image from "next/image";

import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { MagicText } from "@/components/ui/magic-text";
import { NumberTicker } from "@/components/ui/number-ticker";
import { aboutPageData } from "@/data/about/page";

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
    <section className="w-full bg-white py-16 lg:py-[100px]">
      <div className="info_container flex flex-col items-center gap-12 lg:gap-[48px]">
        <div className="flex max-w-[1011px] flex-col items-center gap-[34px] text-center">
          <MagicText
            primary={statementPrimary}
            secondary={statementSecondary}
          />
          <ScrollReveal delay={0.12} duration={0.75} offsetY={20}>
            <SplitCtaButton
              href={cta.href}
              label={cta.label}
              arrowSrc={assets.ctaArrow}
              buttonBgSrc={assets.ctaButtonBg}
              labelClassName="text-white"
            />
          </ScrollReveal>
        </div>

        <div className="grid w-full max-w-[1320px] grid-cols-1 items-end gap-4 lg:grid-cols-3">
          {stats.map((stat, index) => {
            const { value, suffix, decimalPlaces } = parseStatValue(stat.value);

            return (
              <ScrollReveal
                key={stat.id}
                className={`relative flex flex-col justify-between rounded-3xl p-6 ${stat.heightClass} ${stat.offsetClass ?? ""} max-lg:mt-0`}
                style={{ backgroundColor: stat.background }}
                delay={index * 0.11}
                duration={0.7}
                offsetY={36}
              >
                <div className="flex flex-col gap-3">
                  <p className="text-[48px] leading-[1.1] font-[510] text-black">
                    <NumberTicker
                      value={value}
                      suffix={suffix}
                      decimalPlaces={decimalPlaces}
                      delay={index * 0.11 + 0.35}
                    />
                  </p>
                  <p className="text-base leading-[1.35] text-[#13203b]">
                    {stat.label}
                  </p>
                </div>
                <p className="text-right text-base font-[510] text-[#222e48]">
                  {stat.index}
                </p>
                {stat.thumbnailSrc ? (
                  <div className="absolute bottom-6 left-6 h-[76px] w-[182px] overflow-hidden rounded-xl bg-white">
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