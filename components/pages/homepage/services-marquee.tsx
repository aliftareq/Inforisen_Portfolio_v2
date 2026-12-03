"use client";

import Image from "next/image";

import { cn } from "@/lib/utils";
import "@/styles/services-marquee.css";

type ServicesMarqueeProps = {
  phrase: string;
  repeatCount: number;
  ideaSparkleSrc: string;
};

function MarqueeSparkle({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "services-marquee-sparkle relative size-[79px] shrink-0",
        className,
      )}
    >
      <Image
        src={src}
        alt=""
        width={79}
        height={79}
        className="services-marquee-sparkle__img block size-full max-w-none object-contain"
      />
    </span>
  );
}

function MarqueePairCluster({
  phrase,
  ideaSparkleSrc,
  copyKey,
  index,
}: {
  phrase: string;
  ideaSparkleSrc: string;
  copyKey: string;
  index: number;
}) {
  return (
    <span
      key={`${copyKey}-pair-${index}`}
      className="services-marquee-cluster flex shrink-0 items-center gap-6"
    >
      <span className="services-marquee-phrase services-marquee-phrase--lead">
        {phrase}
      </span>
      <MarqueeSparkle
        src={ideaSparkleSrc}
        className="services-marquee-sparkle--pair"
      />
      <span className="services-marquee-phrase services-marquee-phrase--trail">
        {phrase}
      </span>
    </span>
  );
}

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
          key={`${copyKey}-block-${index}`}
          className="services-marquee-block flex shrink-0 items-center gap-6"
        >
          <MarqueePairCluster
            phrase={phrase}
            ideaSparkleSrc={ideaSparkleSrc}
            copyKey={copyKey}
            index={index}
          />
          <MarqueeSparkle
            src={ideaSparkleSrc}
            className="services-marquee-sparkle--gap"
          />
        </span>
      ))}
      {repeatCount % 2 === 1 ? (
        <span className="services-marquee-cluster flex shrink-0 items-center gap-6">
          <span className="services-marquee-phrase services-marquee-phrase--lead">
            {phrase}
          </span>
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