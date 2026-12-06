"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type {
  SplitNumberedCardListItem,
  SplitNumberedCardListProps,
} from "@/types/shared/split-numbered-card-list";

const easeOut = [0.22, 1, 0.36, 1] as const;
const STAGGER_S = 0.11;
const REVEAL_DURATION_S = 0.65;

function ListRowIcon({ icon }: { icon: ReactNode | string }) {
  if (typeof icon === "string") {
    return (
      <Image
        src={icon}
        alt=""
        width={20}
        height={20}
        className="size-5 max-w-none"
        aria-hidden
      />
    );
  }

  return <>{icon}</>;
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
  const hoverMotion =
    "transition-[transform,box-shadow,background-color,gap,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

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
          "group/row flex items-center outline-none",
          splitGapClassName,
        )}
        tabIndex={0}
      >
        <div
          className={cn(
            "relative h-[210px] w-9 shrink-0",
            hoverMotion,
            motionEnabled && "group-hover/row:-translate-y-1 group-focus-within/row:-translate-y-1",
          )}
        >
          <span
            className="absolute inset-0 rounded-[100px] bg-white"
            aria-hidden
          />
          <div className="absolute top-1/2 left-1/2 flex h-[180px] w-[19px] -translate-x-1/2 -translate-y-1/2 flex-col items-start justify-between">
            <span className="text-sm font-medium leading-[1.25] text-[#202020]">
              {item.number}
            </span>
            <div
              className={cn(
                "flex w-full flex-col gap-[3px]",
                hoverMotion,
                motionEnabled &&
                  "group-hover/row:gap-1 group-focus-within/row:gap-1",
              )}
            >
              <span
                className={cn(
                  "h-0.5 w-full rounded-full bg-[#202020]",
                  hoverMotion,
                  motionEnabled &&
                    "group-hover/row:w-[21px] group-focus-within/row:w-[21px]",
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-full rounded-full bg-[#202020]",
                  hoverMotion,
                  motionEnabled &&
                    "group-hover/row:w-[21px] group-focus-within/row:w-[21px]",
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-full rounded-full bg-[#dedede]",
                  hoverMotion,
                  motionEnabled &&
                    "group-hover/row:w-[21px] group-focus-within/row:w-[21px]",
                )}
              />
            </div>
          </div>
        </div>

        <div
          className={cn(
            "flex h-[210px] min-w-0 flex-1 flex-col items-start justify-between rounded-2xl bg-white p-5",
            hoverMotion,
            motionEnabled &&
              "group-hover/row:-translate-y-1.5 group-hover/row:shadow-[0_8px_24px_rgba(0,0,0,0.06)] group-focus-within/row:-translate-y-1.5 group-focus-within/row:shadow-[0_8px_24px_rgba(0,0,0,0.06)]",
          )}
        >
          <div
            className={cn(
              "flex size-9 shrink-0 items-start rounded-[9px] bg-[#f2f2f2] p-[8.182px]",
              hoverMotion,
              motionEnabled &&
                "group-hover/row:scale-105 group-focus-within/row:scale-105",
            )}
          >
            <ListRowIcon icon={item.icon} />
          </div>
          <div className="flex w-full flex-col gap-2.5">
            <h3 className="text-xl font-medium leading-[1.35] text-[#222e48]">
              {item.title}
            </h3>
            <p className="text-base font-normal leading-[1.3] text-[#404a60]">
              {item.description}
            </p>
          </div>
        </div>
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