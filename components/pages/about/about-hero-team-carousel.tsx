import Image from "next/image";

type CarouselSlide = {
  src: string;
  wide: boolean;
};

type AboutHeroTeamCarouselProps = {
  wideSrc: string;
  narrowSrc: string;
};

const PATTERN: boolean[] = [true, false, true, false, true, false, true];

function buildSlides(wideSrc: string, narrowSrc: string): CarouselSlide[] {
  return PATTERN.map((wide) => ({
    wide,
    src: wide ? wideSrc : narrowSrc,
  }));
}

export function AboutHeroTeamCarousel({
  wideSrc,
  narrowSrc,
}: AboutHeroTeamCarouselProps) {
  const slides = [...buildSlides(wideSrc, narrowSrc), ...buildSlides(wideSrc, narrowSrc)];

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[400px] overflow-hidden">
      <div className="absolute top-0 left-1/2 flex w-max -translate-x-[calc(50%-66px)] gap-3">
        {slides.map((slide, index) => (
          <div
            key={`${slide.wide ? "w" : "n"}-${index}`}
            className={`relative shrink-0 overflow-hidden rounded-[34px] bg-black ${
              slide.wide ? "h-[400px] w-[min(423px,42vw)]" : "h-[400px] w-[min(272px,28vw)] border border-[#f0f0f0]"
            }`}
          >
            <Image
              src={slide.src}
              alt=""
              fill
              className="object-cover"
              sizes={slide.wide ? "423px" : "272px"}
              priority={index < 3}
            />
          </div>
        ))}
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-t from-[#f5f5f5] to-transparent"
        aria-hidden
      />
    </div>
  );
}