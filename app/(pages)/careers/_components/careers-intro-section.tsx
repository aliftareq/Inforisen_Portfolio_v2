"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { CareersSectionReveal } from "./careers-section-reveal";
import type { CareersHighlight } from "@/types/careers/page";

type CareersIntroSectionProps = {
  bannerVideo: string;
  highlights: CareersHighlight[];
};

export function CareersIntroSection({
  bannerVideo,
  highlights,
}: CareersIntroSectionProps) {
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = videoWrapRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setInView(true);
      },
      { rootMargin: "240px 0px", threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="careers-intro relative z-[5] px-0 pb-10 pt-0 sm:pb-14 sm:pt-6 lg:pb-[60px] lg:pt-[60px]"
      aria-label="Careers culture"
    >
      <div className="info_container careers-section-gap flex w-full min-w-0 flex-col">
        {/* After hero copy rise (~0.32s delay + ~1.05s duration) */}
        <CareersSectionReveal delay={1.35}>
          <div
            ref={videoWrapRef}
            className="relative aspect-[16/10] max-h-[min(520px,72vh)] w-full overflow-hidden rounded-2xl bg-black sm:rounded-3xl"
          >
            <video
              className="size-full object-cover"
              autoPlay={inView}
              muted
              loop
              playsInline
              preload={inView ? "metadata" : "none"}
              poster="/images/pages/about/hero/carousel-wide.jpg"
            >
              {inView ? <source src={bannerVideo} type="video/mp4" /> : null}
            </video>
          </div>
        </CareersSectionReveal>

        <CareersSectionReveal delay={1.55}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <HighlightPill key={item.id} item={item} />
            ))}
          </div>
        </CareersSectionReveal>
      </div>
    </section>
  );
}

function HighlightPill({ item }: { item: CareersHighlight }) {
  return (
    <div className="flex min-w-0 items-center rounded-2xl bg-[rgba(242,242,242,0.67)] py-2.5 pl-2.5 pr-4 sm:py-3 sm:pl-3 sm:pr-6">
      <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-[#f2f2f2] bg-white sm:size-[54px]">
          <Image
            src={item.iconSrc}
            alt=""
            width={32}
            height={32}
            className="size-7 sm:size-8"
          />
        </span>
        <p className="text-base font-headline leading-[1.3] text-black sm:text-lg">
          {item.label}
        </p>
      </div>
    </div>
  );
}