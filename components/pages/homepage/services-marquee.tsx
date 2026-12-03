"use client";

import Image from "next/image";

import "@/styles/services-marquee.css";

type ServicesMarqueeProps = {
  phrase: string;
  repeatCount: number;
  ideaSparkleSrc: string;
};

function MarqueeSequence({
  phrase,
  repeatCount,
  ideaSparkleSrc,
  copyKey,
}: {
  phrase: string;
  repeatCount: number;
  ideaSparkleSrc: string;
  copyKey: string;
}) {
  const clusterCount = Math.max(1, Math.floor(repeatCount / 2));

  return (
    <>
      {Array.from({ length: clusterCount }, (_, index) => (
        <span
          key={`${copyKey}-cluster-${index}`}
          className="services-marquee-cluster flex shrink-0 items-center gap-6"
        >
          <span className="services-marquee-phrase">{phrase}</span>
          <span className="services-marquee-phrase">{phrase}</span>
          <span className="relative size-[79px] shrink-0">
            <Image
              src={ideaSparkleSrc}
              alt=""
              width={79}
              height={79}
              className="block size-full max-w-none object-contain"
            />
          </span>
        </span>
      ))}
      {repeatCount % 2 === 1 ? (
        <span className="services-marquee-cluster flex shrink-0 items-center gap-6">
          <span className="services-marquee-phrase">{phrase}</span>
        </span>
      ) : null}
    </>
  );
}

export function ServicesMarquee({
  phrase,
  repeatCount,
  ideaSparkleSrc,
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
          />
        </div>
        <div className="flex shrink-0 items-center gap-6" aria-hidden>
          <MarqueeSequence
            copyKey="b"
            phrase={phrase}
            repeatCount={repeatCount}
            ideaSparkleSrc={ideaSparkleSrc}
          />
        </div>
      </div>
    </div>
  );
}