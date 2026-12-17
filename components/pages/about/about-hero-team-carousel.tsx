"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useMemo } from "react";

import "@/styles/about-hero-carousel.css";
import { cn } from "@/lib/utils";

const easeOut = [0.22, 1, 0.36, 1] as const;

/** Strict wide ↔ narrow; ends narrow so loop joins narrow → wide (never same src twice in a row). */
const SLOT_PATTERN = [true, false, true, false, true, false] as const;

type CarouselSlide = {
  id: number;
  wide: boolean;
  src: string;
};

type AboutHeroTeamCarouselProps = {
  wideSrc: string;
  narrowSrc: string;
  className?: string;
};

function CarouselSlideCard({ slide }: { slide: CarouselSlide }) {
  return (
    <div
      className={
        slide.wide
          ? "about-hero-carousel__slide about-hero-carousel__slide--wide"
          : "about-hero-carousel__slide about-hero-carousel__slide--narrow"
      }
    >
      <Image
        src={slide.src}
        alt=""
        fill
        unoptimized
        className="object-cover"
        sizes={
          slide.wide
            ? "(max-width: 767px) 64vw, 423px"
            : "(max-width: 767px) 44vw, 272px"
        }
      />
    </div>
  );
}

function buildBaseSlides(wideSrc: string, narrowSrc: string): CarouselSlide[] {
  return SLOT_PATTERN.map((wide, id) => ({
    id,
    wide,
    src: wide ? wideSrc : narrowSrc,
  }));
}

function buildSeamlessLoop(base: CarouselSlide[]): CarouselSlide[] {
  const loop = [...base, ...base];
  for (let i = 0; i < loop.length - 1; i++) {
    if (loop[i].src === loop[i + 1].src) {
      throw new Error(
        `About hero carousel: adjacent duplicate src at index ${i}`,
      );
    }
  }
  return loop;
}

export function AboutHeroTeamCarousel({
  wideSrc,
  narrowSrc,
  className,
}: AboutHeroTeamCarouselProps) {
  const reduceMotion = useReducedMotion();

  const baseSlides = useMemo(
    () => buildBaseSlides(wideSrc, narrowSrc),
    [wideSrc, narrowSrc],
  );

  const loopSlides = useMemo(() => buildSeamlessLoop(baseSlides), [baseSlides]);

  return (
    <div className={cn("about-hero-carousel", className)} aria-hidden>
      <div className="about-hero-carousel__frame">
        <div className="about-hero-carousel__track">
          <div className="about-hero-carousel__marquee">
            <div className="about-hero-carousel__group">
              {loopSlides.map((slide, index) => {
                const isDuplicate = index >= baseSlides.length;
                const staggerIndex = index % baseSlides.length;
                const key = `${isDuplicate ? "dup" : "run"}-${slide.id}-${slide.wide ? "w" : "n"}-${index}`;
                const card = <CarouselSlideCard slide={slide} />;

                if (reduceMotion) {
                  return (
                    <div
                      key={key}
                      className="about-hero-carousel__item"
                      aria-hidden={isDuplicate || undefined}
                    >
                      {card}
                    </div>
                  );
                }

                return (
                  <motion.div
                    key={key}
                    className="about-hero-carousel__item"
                    aria-hidden={isDuplicate || undefined}
                    initial={{ opacity: 0, y: 40, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.9,
                      ease: easeOut,
                      delay: 0.38 + staggerIndex * 0.08,
                    }}
                  >
                    {card}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}