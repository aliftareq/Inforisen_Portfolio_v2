import Image from "next/image";

import { ideasToShapeData } from "@/data/home/ideas-to-shape";
import { cn } from "@/lib/utils";

type IdeasToShapeSectionProps = {
  className?: string;
};

export function IdeasToShapeSection({ className }: IdeasToShapeSectionProps) {
  const { title, portfolioCardCount, assets } = ideasToShapeData;
  const portfolioCards = Array.from({ length: portfolioCardCount }, (_, index) => index);

  return (
    <section
      className={cn("relative w-full", className)}
      aria-labelledby="ideas-to-shape-title"
    >
      {/* 26086:32568 — hero on white */}
      <div className="bg-white py-[100px]">
        <div className="info_container relative flex min-h-[min(840px,90vw)] w-full min-w-0 items-center justify-center overflow-x-clip py-8">
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 size-[min(840px,92vw)] -translate-x-1/2 -translate-y-1/2"
            aria-hidden
          >
            <div className="flex size-full -rotate-90 items-center justify-center">
              <Image
                src={assets.heroEllipse}
                alt=""
                width={840}
                height={840}
                className="block size-full max-w-none"
              />
            </div>
          </div>

          <div className="relative z-10 flex w-full max-w-[589px] flex-col items-center gap-8 text-center">
            <h2
              id="ideas-to-shape-title"
              className="flex flex-wrap items-center justify-center gap-2 text-[clamp(2rem,5vw,54px)] leading-[1.1] font-headline whitespace-nowrap text-black"
            >
              <span>{title.lead}</span>
              <span className="text-brand">{title.accent}</span>
            </h2>

            <div className="relative h-[128px] w-full max-w-[313px] overflow-hidden rounded-[14px] bg-black">
              <Image
                src={assets.heroPhonePreview}
                alt="Mobile product preview"
                fill
                sizes="313px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 26086:32577 — portfolio grid on black */}
      <div className="bg-black py-[100px]" data-bottom-nav-surface="dark">
        <div className="info_container w-full min-w-0">
          <div className="grid grid-cols-1 gap-x-4 gap-y-[14px] sm:grid-cols-2">
            {portfolioCards.map((cardIndex) => (
              <div
                key={cardIndex}
                className="relative h-[min(358px,55vw)] min-h-[220px] w-full overflow-hidden rounded-3xl bg-[#ebebeb]"
              >
                <Image
                  src={assets.portfolioCard}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 652px"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}