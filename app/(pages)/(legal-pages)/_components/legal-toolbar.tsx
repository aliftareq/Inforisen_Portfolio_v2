"use client";

import { Search } from "lucide-react";
import type { FormEvent } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { LinkTo } from "@/components/shared/link-to";
import { legalTabs } from "@/data/legal/shared";
import type { LegalTabId } from "@/types/legal/page";
import { cn } from "@/lib/utils";

type LegalToolbarProps = {
  activeTabId: LegalTabId;
  searchPlaceholder: string;
  searchSubmitLabel: string;
  query: string;
  onQueryChange: (value: string) => void;
};

export function LegalToolbar({
  activeTabId,
  searchPlaceholder,
  searchSubmitLabel,
  query,
  onQueryChange,
}: LegalToolbarProps) {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <nav
        className="flex flex-wrap items-center gap-3"
        aria-label="Legal policies"
      >
        {legalTabs.map((tab) => {
          const active = tab.id === activeTabId;
          return (
            <LinkTo
              key={tab.id}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                buttonVariants({
                  variant: active ? "default" : "outline",
                  size: "lg",
                }),
                "h-auto rounded-xl px-6 py-4 text-base font-headline leading-[1.35]",
                active
                  ? "border-white bg-gradient-to-b from-[#1486ff] to-[#76b8ff] text-white hover:from-[#1486ff] hover:to-[#76b8ff]"
                  : "border-n40 bg-white text-[#5b6477] hover:bg-n20 hover:text-[#5b6477]",
              )}
            >
              {tab.label}
            </LinkTo>
          );
        })}
      </nav>

      <form
        className="flex h-14 w-full items-center justify-between gap-2 rounded-xl border border-n40 bg-white py-2.5 pr-1 pl-5 sm:max-w-[420px]"
        role="search"
        onSubmit={onSubmit}
      >
        <label className="sr-only" htmlFor="legal-content-search">
          {searchPlaceholder}
        </label>
        <input
          id="legal-content-search"
          type="search"
          name="q"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={searchPlaceholder}
          className="min-w-0 flex-1 bg-transparent text-base font-headline leading-[1.35] text-n700 outline-none placeholder:text-[#798090]"
        />
        <Button
          type="submit"
          size="icon-lg"
          aria-label={searchSubmitLabel}
          className="size-12 rounded-lg border-0 bg-gradient-to-b from-[#1486ff] to-[#76b8ff] text-white hover:from-[#1486ff] hover:to-[#76b8ff]"
        >
          <Search className="size-6" strokeWidth={2} aria-hidden />
        </Button>
      </form>
    </div>
  );
}
