import Image from "next/image";

import type { AboutPageData } from "@/types/about/page";

type ContactHeroBackgroundProps = {
  assets: Pick<
    AboutPageData["hero"]["assets"],
    "skyEllipses" | "heroBackground"
  >;
};

/** Contact hero — sky + scene; single bottom glow only (no side blurs, no scene fade mask). */
export function ContactHeroBackground({ assets }: ContactHeroBackgroundProps) {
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

      <div className="absolute top-0 left-1/2 h-[920px] w-full max-w-[1920px] -translate-x-1/2">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={assets.heroBackground}
            alt=""
            width={1920}
            height={920}
            className="absolute top-0 left-0 h-[84.85%] w-full max-w-none object-cover object-[50%_54%]"
            sizes="100vw"
            priority
          />
        </div>

        <div className="absolute top-[578px] left-1/2 h-[611px] w-[1920px] max-w-none -translate-x-1/2 bg-white blur-[100px]" />
      </div>
    </div>
  );
}