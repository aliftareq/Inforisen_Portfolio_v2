"use client";

import Image from "next/image";

import "@/styles/services-marquee.css";

type ServicesMarqueeProps = {
  phrase: string;
  repeatCount: number;
  ideaSparkleSrc: string;
  marqueeDotSrc: string;
};

function MarqueeSequence({
  phrase,
  repeatCount,
  ideaSparkleSrc,
  marqueeDotSrc,
  copyKey,
}: {
  phrase: string;
  repeatCount: number;
  ideaSparkleSrc: string;
  marqueeDotSrc: string;
  copyKey: string;
}) {
  return (
    <>
      {Array.from({ length: repeatCount }, (_, index) => (
        <span
          key={`${copyKey}-item-${index}`}
          className="flex shrink-0 items-center gap-6"
        >
          <span className="services-marquee-phrase">{phrase}</span>
          {index < repeatCount - 1 ? (
            <span className="relative size-[79px] shrink-0">
              <Image
                src={ideaSparkleSrc}
                alt=""
                width={79}
                height={79}
                className="block size-full max-w-none object-contain"
              />
            </span>
          ) : null}
        </span>
      ))}
      <span className="relative size-9 shrink-0">
        <Image
          src={marqueeDotSrc}
          alt=""
          width={36}
          height={36}
          className="block size-full max-w-none"
        />
      </span>
    </>
  );
}

export function ServicesMarquee({
  phrase,
  repeatCount,
  ideaSparkleSrc,
  marqueeDotSrc,
}: ServicesMarqueeProps) {
  return (
    <div className="services-marquee pb-2">
      <div className="services-marquee-track">
        <div className="flex shrink-0 items-center gap-6">
          <MarqueeSequence
            copyKey="a"
            phrase={phrase}
            repeatCount={repeatCount}
            ideaSparkleSrc={ideaSparkleSrc}
            marqueeDotSrc={marqueeDotSrc}
          />
        </div>
        <div className="flex shrink-0 items-center gap-6" aria-hidden>
          <MarqueeSequence
            copyKey="b"
            phrase={phrase}
            repeatCount={repeatCount}
            ideaSparkleSrc={ideaSparkleSrc}
            marqueeDotSrc={marqueeDotSrc}
          />
        </div>
      </div>
    </div>
  );
}