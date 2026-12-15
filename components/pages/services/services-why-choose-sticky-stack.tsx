import Image from "next/image";

import { cn } from "@/lib/utils";
import type { ServicesWhyChooseItem } from "@/types/services/page";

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
    <div className="flex items-center gap-[11px]">
      <div className="relative h-[210px] w-9 shrink-0">
        <span
          className="absolute inset-0 rounded-[100px] bg-white"
          aria-hidden
        />
        <div className="absolute top-1/2 left-1/2 flex h-[180px] w-[19px] -translate-x-1/2 -translate-y-1/2 flex-col items-start justify-between">
          <span className="text-sm font-medium leading-[1.25] text-[#202020]">
            {item.index}
          </span>
          <div className="flex w-full flex-col gap-[3px]" aria-hidden>
            <span className="h-0.5 w-full rounded-full bg-[#202020]" />
            <span className="h-0.5 w-full rounded-full bg-[#202020]" />
            <span className="h-0.5 w-full rounded-full bg-[#dedede]" />
          </div>
        </div>
      </div>

      <article className="flex h-[210px] min-w-0 flex-1 flex-col items-start justify-between rounded-2xl bg-white p-5">
        <div className="flex size-9 shrink-0 items-start rounded-[9px] bg-[#f2f2f2] p-[8.182px]">
          <Image
            src={featureIconSrc}
            alt=""
            width={20}
            height={20}
            className="size-5 max-w-none"
            aria-hidden
          />
        </div>
        <div className="flex w-full flex-col gap-2.5">
          <h3 className="text-xl font-medium leading-[1.35] text-[#222e48]">
            {item.title}
          </h3>
          <p className="text-base font-normal leading-[1.3] text-[#404a60]">
            {item.description}
          </p>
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