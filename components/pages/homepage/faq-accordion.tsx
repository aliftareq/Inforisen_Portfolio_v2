"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

import type { FaqData, FaqItem } from "@/types/home/faq";
import { cn } from "@/lib/utils";

type FaqAccordionProps = {
  items: FaqItem[];
  chevronSrc: FaqData["assets"]["accordionChevron"];
  defaultOpenId?: string;
  className?: string;
};

export function FaqAccordion({
  items,
  chevronSrc,
  defaultOpenId,
  className,
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState(
    () => defaultOpenId ?? items[0]?.id ?? "",
  );

  const toggle = useCallback((id: string) => {
    setOpenId((current) => (current === id ? "" : id));
  }, []);

  return (
    <ul className={cn("flex w-full flex-col gap-3", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;

        return (
          <li key={item.id}>
            <div
              className={cn(
                "border border-white bg-[#f5f5f5] shadow-[0px_2px_2px_rgba(0,0,0,0.09)]",
                isOpen
                  ? "flex flex-col gap-4 rounded-2xl p-5"
                  : "rounded-xl px-5 py-6",
              )}
            >
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className="flex w-full items-center justify-between gap-4 text-left"
                aria-expanded={isOpen}
              >
                <span className="text-lg leading-[1.3] font-[510] text-black">
                  {item.question}
                </span>
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded bg-white",
                    isOpen && "rotate-180",
                  )}
                  aria-hidden
                >
                  <Image
                    src={chevronSrc}
                    alt=""
                    width={12}
                    height={7}
                    className="block w-[11.5px] max-w-none"
                  />
                </span>
              </button>
              {isOpen ? (
                <div className="rounded-xl bg-white px-4 py-3 shadow-[0px_2px_2px_rgba(0,0,0,0.05)]">
                  <p className="text-base leading-[1.35] font-normal text-[#222e48]">
                    {item.answer}
                  </p>
                </div>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}