import Image from "next/image";

import { whyChooseUsData } from "@/data/home/why-choose-us";
import { cn } from "@/lib/utils";

type WhyChooseTechStackCardProps = {
  className?: string;
};

/** Figma 26086:32337 — orbit visual + vertical “USING STACK” label */
export function WhyChooseTechStackCard({
  className,
}: WhyChooseTechStackCardProps) {
  const { cardTechStackOrbit } = whyChooseUsData.assets;

  return (
    <div
      className={cn(
        "relative min-h-[280px] w-full overflow-hidden rounded-2xl bg-white sm:min-h-[354px]",
        className,
      )}
      role="img"
      aria-label="Technology stack visualization"
    >
      <div
        className="pointer-events-none absolute -top-[17%] -left-[54%] h-[132%] w-[138%] rounded-full bg-[#f8f9fc] blur-[10px]"
        aria-hidden
      />

      <div className="absolute top-1/2 left-[-18%] w-[99%] max-w-none -translate-y-1/2">
        <Image
          src={cardTechStackOrbit}
          alt=""
          width={864}
          height={1062}
          className="h-auto w-full max-w-none"
          sizes="(max-width: 640px) 90vw, 320px"
          quality={95}
          unoptimized
          draggable={false}
        />
      </div>

      <div
        className="pointer-events-none absolute -top-[17%] -left-[54%] h-[132%] w-[138%] rounded-full bg-gradient-to-r from-[#f8f9fc] from-28% to-[rgba(248,249,252,0)] to-[72.7%] blur-[10px]"
        aria-hidden
      />

      <div className="pointer-events-none absolute top-[4.2%] right-3 flex h-[90.4%] w-[14%] items-center justify-center">
        <p
          className="-rotate-90 text-[clamp(2.25rem,12vw,3.125rem)] leading-none font-[510] whitespace-pre text-[rgba(200,200,200,0.2)]"
          aria-hidden
        >
          USING{"  "}STACK
        </p>
      </div>
    </div>
  );
}