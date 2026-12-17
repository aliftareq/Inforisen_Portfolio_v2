import Image from "next/image";

import type { AboutPageData } from "@/types/about/page";

type AboutHeroBackgroundProps = {
  assets: AboutPageData["hero"]["assets"];
  /** Sky ellipses only — sits under ASCII (no decorative clouds). */
  skyOnly?: boolean;
  /** Hero scene + bottom white glow — above ASCII, faded out in the sky band. */
  sceneOnly?: boolean;
  /** Top mask + bottom blurs on scene photo (off on `/about` hero). */
  sceneImageFade?: boolean;
  /** Hide scene band over carousel row (`/about` only). */
  sceneClipBottom?: boolean;
};

/** Figma node 27628:8031 — sky + scene (clouds omitted; not in About hero spec). */
export function AboutHeroBackground({
  assets,
  skyOnly = false,
  sceneOnly = false,
  sceneImageFade = true,
  sceneClipBottom = false,
}: AboutHeroBackgroundProps) {
  const showSky = !sceneOnly;
  const showScene = !skyOnly;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {showSky ? (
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
      ) : null}

      {showScene ? (
        <div
          className={
            sceneClipBottom
              ? "absolute top-0 left-1/2 h-[920px] w-full max-w-[1920px] -translate-x-1/2 about-hero-scene--clipped"
              : "absolute top-0 left-1/2 h-[920px] w-full max-w-[1920px] -translate-x-1/2"
          }
        >
          <div
            className="absolute inset-0 overflow-hidden"
            style={
              sceneImageFade
                ? {
                    maskImage:
                      "linear-gradient(to bottom, transparent 0%, transparent 34%, rgba(0,0,0,0.35) 42%, #000 58%, #000 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, transparent 0%, transparent 34%, rgba(0,0,0,0.35) 42%, #000 58%, #000 100%)",
                  }
                : undefined
            }
          >
            <Image
              src={assets.heroBackground}
              alt=""
              width={1920}
              height={920}
              className={
                sceneClipBottom
                  ? "about-hero-scene__image absolute top-0 left-0 h-[84.85%] w-full max-w-none object-cover object-[50%_54%]"
                  : "absolute top-0 left-0 h-[84.85%] w-full max-w-none object-cover object-[50%_54%]"
              }
              sizes="100vw"
              priority
            />
          </div>

          {sceneImageFade ? (
            <>
              <div className="absolute top-[578px] left-1/2 h-[611px] w-[1920px] max-w-none -translate-x-1/2 bg-white blur-[100px]" />
              <div className="absolute top-[561px] left-[calc(50%+806px)] h-[611px] w-[746px] -translate-x-1/2 bg-white blur-[100px]" />
              <div className="absolute top-[561px] left-[calc(50%-846px)] h-[611px] w-[746px] -translate-x-1/2 bg-white blur-[100px]" />
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}