import Image from "next/image";

import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { aboutPageData } from "@/data/about/page";

export function AboutTeamIntroSection() {
  const { teamIntro } = aboutPageData;
  const { statementPrimary, statementSecondary, cta, stats, assets } = teamIntro;

  return (
    <section className="w-full bg-white py-16 lg:py-[100px]">
      <div className="info_container flex flex-col items-center gap-12 lg:gap-[48px]">
        <div className="flex max-w-[1011px] flex-col items-center gap-[34px] text-center">
          <p className="text-[clamp(1.5rem,3vw,34px)] leading-[1.3] font-[590] text-black">
            <span>{statementPrimary}</span>
            <span className="text-black/50">{statementSecondary}</span>
          </p>
          <SplitCtaButton
            href={cta.href}
            label={cta.label}
            arrowSrc={assets.ctaArrow}
            buttonBgSrc={assets.ctaButtonBg}
            labelClassName="text-white"
          />
        </div>

        <div className="grid w-full max-w-[1320px] grid-cols-1 items-end gap-4 lg:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className={`relative flex flex-col justify-between rounded-3xl p-6 ${stat.heightClass} ${stat.offsetClass ?? ""} max-lg:mt-0`}
              style={{ backgroundColor: stat.background }}
            >
              <div className="flex flex-col gap-3">
                <p className="text-[48px] leading-[1.1] font-[510] text-black">
                  {stat.value}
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}