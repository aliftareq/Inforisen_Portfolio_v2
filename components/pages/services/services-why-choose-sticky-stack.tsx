import Image from "next/image";

import {
  SPLIT_NUMBERED_CARD_HOVER_EASE,
  splitNumberedCardHoverFill,
  splitNumberedCardIconHover,
  splitNumberedCardTextHover,
} from "@/lib/split-numbered-card-hover";
import { cn } from "@/lib/utils";
import type { ServicesWhyChooseItem } from "@/types/services/page";

const railLineMotion = cn(
  "motion-safe:transition-[width,background-color] motion-safe:duration-[420ms]",
  SPLIT_NUMBERED_CARD_HOVER_EASE,
  "motion-reduce:transition-none",
);

type ServicesWhyChooseStickyStackProps = {
  items: ServicesWhyChooseItem[];
  featureIconSrc: string;
  className?: string;
};

function WhyChooseCard({
  item,
  featureIconSrc,
}: {
  item: ServicesWhyChooseItem;
  featureIconSrc: string;
}) {
  return (
    <div className="group/row flex items-stretch gap-[11px] outline-none" tabIndex={0}>
      <div className="relative w-9 shrink-0 self-stretch min-h-[210px] overflow-hidden rounded-[100px] lg:h-[210px]">
        <span className="absolute inset-0 bg-white" aria-hidden />
        <span
          className={cn(splitNumberedCardHoverFill(), "rounded-[100px]")}
          aria-hidden
        />
        <div className="relative z-10 flex h-full min-h-[210px] items-center justify-center lg:min-h-0 lg:h-[210px]">
          <div className="flex h-[180px] w-[19px] flex-col items-start justify-between">
            <span
              className={cn(
                "text-sm font-medium leading-[1.25] text-[#202020]",
                splitNumberedCardTextHover("motion-safe:delay-[60ms]"),
                "group-hover/row:text-white group-focus-within/row:text-white",
              )}
            >
              {item.index}
            </span>
            <div className="flex w-full flex-col gap-[3px]" aria-hidden>
              <span
                className={cn(
                  "h-0.5 w-full rounded-full bg-[#202020]",
                  railLineMotion,
                  "group-hover/row:w-[21px] group-hover/row:bg-white group-focus-within/row:w-[21px] group-focus-within/row:bg-white",
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-full rounded-full bg-[#202020]",
                  railLineMotion,
                  "group-hover/row:w-[21px] group-hover/row:bg-white group-focus-within/row:w-[21px] group-focus-within/row:bg-white",
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-full rounded-full bg-[#dedede]",
                  railLineMotion,
                  "group-hover/row:w-[21px] group-hover/row:bg-white/50 group-focus-within/row:w-[21px] group-focus-within/row:bg-white/50",
                )}
              />
            </div>
          </div>
        </div>
      </div>

      <article className="relative min-h-[210px] min-w-0 flex-1 overflow-hidden rounded-2xl bg-white lg:h-[210px]">
        <span
          className={cn(
            splitNumberedCardHoverFill("motion-safe:delay-[90ms]"),
            "rounded-2xl",
          )}
          aria-hidden
        />
        <div className="relative z-10 flex min-h-[210px] flex-col items-start justify-between gap-4 p-5 lg:h-[210px] lg:gap-0">
          <div
            className={cn(
              "flex size-9 shrink-0 items-start rounded-[9px] bg-[#f2f2f2] p-[8.182px]",
              splitNumberedCardTextHover("motion-safe:delay-[100ms]"),
              "group-hover/row:bg-white/15 group-focus-within/row:bg-white/15",
            )}
          >
            <Image
              src={featureIconSrc}
              alt=""
              width={20}
              height={20}
              className={cn(
                splitNumberedCardIconHover(),
                "motion-safe:delay-[120ms]",
              )}
              aria-hidden
            />
          </div>
          <div className="flex w-full flex-col gap-2">
            <h3
              className={cn(
                "text-lg font-medium leading-[1.35] text-[#222e48] lg:text-xl",
                splitNumberedCardTextHover("motion-safe:delay-[130ms]"),
                "group-hover/row:text-white group-focus-within/row:text-white",
              )}
            >
              {item.title}
            </h3>
            <p
              className={cn(
                "text-sm font-normal leading-[1.35] text-[#404a60] lg:text-base lg:leading-[1.3]",
                splitNumberedCardTextHover("motion-safe:delay-[150ms]"),
                "group-hover/row:text-white/85 group-focus-within/row:text-white/85",
              )}
            >
              {item.description}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}

/** Desktop why-choose cards — static list (no scroll/stack animation). */
export function ServicesWhyChooseStickyStack({
  items,
  featureIconSrc,
  className,
}: ServicesWhyChooseStickyStackProps) {
  return (
    <ul
      className={cn(
        "flex list-none flex-col gap-3 rounded-[24px] bg-[#ededed] p-3",
        className,
      )}
      aria-label="Why choose us highlights"
    >
      {items.map((item) => (
        <li key={item.index}>
          <WhyChooseCard item={item} featureIconSrc={featureIconSrc} />
        </li>
      ))}
    </ul>
  );
}