"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import {
  SPLIT_NUMBERED_CARD_HOVER_EASE,
  splitNumberedCardHoverFill,
  splitNumberedCardIconHover,
  splitNumberedCardTextHover,
} from "@/lib/split-numbered-card-hover";
import { cn } from "@/lib/utils";
import type {
  SplitNumberedCardListItem,
  SplitNumberedCardListProps,
} from "@/types/shared/split-numbered-card-list";

const easeOut = [0.22, 1, 0.36, 1] as const;
const STAGGER_S = 0.11;
const REVEAL_DURATION_S = 0.65;

const railLineMotion = cn(
  "motion-safe:transition-[width,background-color] motion-safe:duration-[420ms]",
  SPLIT_NUMBERED_CARD_HOVER_EASE,
  "motion-reduce:transition-none",
);

function ListRowIcon({
  icon,
  motionEnabled,
}: {
  icon: ReactNode | string;
  motionEnabled: boolean;
}) {
  const iconClass = cn(
    motionEnabled ? splitNumberedCardIconHover() : "size-5 max-w-none",
    motionEnabled && "motion-safe:delay-[120ms]",
  );

  if (typeof icon === "string") {
    return (
      <Image
        src={icon}
        alt=""
        width={20}
        height={20}
        className={iconClass}
        aria-hidden
      />
    );
  }

  return <span className={iconClass}>{icon}</span>;
}

type SplitNumberedCardListRowProps = {
  item: SplitNumberedCardListItem;
  index: number;
  splitGapClassName: string;
  reduceMotion: boolean | null;
};

function SplitNumberedCardListRow({
  item,
  index,
  splitGapClassName,
  reduceMotion,
}: SplitNumberedCardListRowProps) {
  const motionEnabled = !reduceMotion;

  return (
    <motion.li
      className="list-none"
      initial={motionEnabled ? { opacity: 0, y: 24 } : false}
      whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.25, margin: "0px 0px -8% 0px" }}
      transition={{
        duration: REVEAL_DURATION_S,
        delay: index * STAGGER_S,
        ease: easeOut,
      }}
    >
      <div
        className={cn(
          "group/row flex items-stretch outline-none",
          splitGapClassName,
        )}
        tabIndex={0}
      >
        <div className="relative w-9 shrink-0 self-stretch min-h-[210px] overflow-hidden rounded-[100px] lg:h-[210px]">
          <span className="absolute inset-0 bg-white" aria-hidden />
          {motionEnabled ? (
            <span
              className={cn(splitNumberedCardHoverFill(), "rounded-[100px]")}
              aria-hidden
            />
          ) : null}
          <div className="relative z-10 flex h-full min-h-[210px] items-center justify-center lg:min-h-0 lg:h-[210px]">
            <div className="flex h-[180px] w-[19px] flex-col items-start justify-between">
              <span
                className={cn(
                  "text-sm font-medium leading-[1.25] text-[#202020]",
                  motionEnabled &&
                    cn(
                      splitNumberedCardTextHover("motion-safe:delay-[60ms]"),
                      "group-hover/row:text-white group-focus-within/row:text-white",
                    ),
                )}
              >
                {item.number}
              </span>
              <div className="flex w-full flex-col gap-[3px]" aria-hidden>
                <span
                  className={cn(
                    "h-0.5 w-full rounded-full bg-[#202020]",
                    motionEnabled && railLineMotion,
                    motionEnabled &&
                      "group-hover/row:w-[21px] group-hover/row:bg-white group-focus-within/row:w-[21px] group-focus-within/row:bg-white",
                  )}
                />
                <span
                  className={cn(
                    "h-0.5 w-full rounded-full bg-[#202020]",
                    motionEnabled && railLineMotion,
                    motionEnabled &&
                      "group-hover/row:w-[21px] group-hover/row:bg-white group-focus-within/row:w-[21px] group-focus-within/row:bg-white",
                  )}
                />
                <span
                  className={cn(
                    "h-0.5 w-full rounded-full bg-[#dedede]",
                    motionEnabled && railLineMotion,
                    motionEnabled &&
                      "group-hover/row:w-[21px] group-hover/row:bg-white/50 group-focus-within/row:w-[21px] group-focus-within/row:bg-white/50",
                  )}
                />
              </div>
            </div>
          </div>
        </div>

        <article className="relative min-h-[210px] min-w-0 flex-1 overflow-hidden rounded-2xl bg-white lg:h-[210px]">
          {motionEnabled ? (
            <span
              className={cn(
                splitNumberedCardHoverFill("motion-safe:delay-[90ms]"),
                "rounded-2xl",
              )}
              aria-hidden
            />
          ) : null}
          <div className="relative z-10 flex min-h-[210px] flex-col items-start justify-between gap-4 p-5 lg:h-[210px] lg:gap-0">
            <div
              className={cn(
                "flex size-9 shrink-0 items-start rounded-[9px] bg-[#f2f2f2] p-[8.182px]",
                motionEnabled &&
                  cn(
                    splitNumberedCardTextHover("motion-safe:delay-[100ms]"),
                    "group-hover/row:bg-white/15 group-focus-within/row:bg-white/15",
                  ),
              )}
            >
              <ListRowIcon icon={item.icon} motionEnabled={motionEnabled} />
            </div>
            <div className="flex w-full flex-col gap-2">
              <h3
                className={cn(
                  "text-lg font-medium leading-[1.35] text-[#222e48] lg:text-xl",
                  motionEnabled &&
                    cn(
                      splitNumberedCardTextHover("motion-safe:delay-[130ms]"),
                      "group-hover/row:text-white group-focus-within/row:text-white",
                    ),
                )}
              >
                {item.title}
              </h3>
              <p
                className={cn(
                  "text-sm font-normal leading-[1.35] text-[#404a60] lg:text-base lg:leading-[1.3]",
                  motionEnabled &&
                    cn(
                      splitNumberedCardTextHover("motion-safe:delay-[150ms]"),
                      "group-hover/row:text-white/85 group-focus-within/row:text-white/85",
                    ),
                )}
              >
                {item.description}
              </p>
            </div>
          </div>
        </article>
      </div>
    </motion.li>
  );
}

export function SplitNumberedCardList({
  items,
  className,
  rowGapClassName = "flex flex-col gap-3",
  splitGapClassName = "gap-[11px]",
  replayKey,
}: SplitNumberedCardListProps) {
  const reduceMotion = useReducedMotion();

  return (
    <ul
      className={cn(rowGapClassName, className)}
      aria-label="Numbered highlights"
    >
      {items.map((item, index) => (
        <SplitNumberedCardListRow
          key={`${item.id}-${replayKey ?? "initial"}`}
          item={item}
          index={index}
          splitGapClassName={splitGapClassName}
          reduceMotion={reduceMotion}
        />
      ))}
    </ul>
  );
}