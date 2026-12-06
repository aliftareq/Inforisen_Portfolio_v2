import Image from "next/image";

import type { ProjectsPageData } from "@/types/projects/page";

type ProjectsHeroBackgroundProps = {
  assets: ProjectsPageData["hero"]["assets"];
};

/** Figma Frame 2147243688 / image node 27628:8031 — background only (no copy). */
export function ProjectsHeroBackground({ assets }: ProjectsHeroBackgroundProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute top-[-672px] left-1/2 flex h-[1025.074px] w-[2500px] max-w-none -translate-x-1/2 items-center justify-center opacity-70">
        <div className="-scale-y-100 flex-none">
          <div className="relative h-[1025.074px] w-[2500px]">
            <div className="absolute inset-[-28.01%_-11.49%]">
              <Image
                src={assets.skyEllipses}
                alt=""
                width={2500}
                height={1025}
                className="size-full max-w-none"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-[calc(50%+137.5px)] left-[calc(50%-699px)] hidden h-[197px] w-[838px] -translate-x-1/2 -translate-y-1/2 mix-blend-screen opacity-50 lg:block">
        <CloudImage src={assets.cloud} className="object-cover object-left" />
      </div>

      <div className="absolute top-[calc(50%+552.33px)] left-[calc(50%-833.73px)] hidden h-[197.155px] w-[622.758px] -translate-x-1/2 -translate-y-1/2 mix-blend-screen opacity-30 lg:block">
        <CloudImage src={assets.cloud} />
      </div>

      <div className="absolute top-[757px] right-[-81px] hidden h-[197px] w-[722px] mix-blend-screen opacity-60 lg:block">
        <div className="relative size-full overflow-hidden">
          <Image
            src={assets.cloud}
            alt=""
            fill
            className="object-cover object-right"
            sizes="722px"
          />
        </div>
      </div>

      <div className="absolute top-0 left-1/2 h-[920px] w-full max-w-[1920px] -translate-x-1/2">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={assets.heroPattern}
            alt=""
            width={1920}
            height={920}
            className="absolute top-0 left-0 h-[84.85%] w-full max-w-none object-cover object-[50%_54%]"
            sizes="100vw"
            priority
          />
        </div>

        <div className="absolute top-[578px] left-1/2 h-[611px] w-[1920px] max-w-none -translate-x-1/2 bg-white blur-[100px]" />
        <div className="absolute top-[561px] left-[calc(50%+806px)] h-[611px] w-[746px] -translate-x-1/2 bg-white blur-[100px]" />
        <div className="absolute top-[561px] left-[calc(50%-846px)] h-[611px] w-[746px] -translate-x-1/2 bg-white blur-[100px]" />
      </div>
    </div>
  );
}

function CloudImage({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  return (
    <div className="relative size-full overflow-hidden">
      <Image src={src} alt="" fill className={className ?? "object-cover"} sizes="838px" />
    </div>
  );
}