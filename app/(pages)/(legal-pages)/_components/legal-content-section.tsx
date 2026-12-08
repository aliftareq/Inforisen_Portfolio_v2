"use client";

import { useMemo, useState } from "react";

import { LegalSectionCard } from "./legal-section-card";
import { LegalToolbar } from "./legal-toolbar";
import type { LegalPageData } from "@/types/legal/page";

type LegalContentSectionProps = {
  data: Pick<LegalPageData, "tabId" | "search" | "sections">;
};

export function LegalContentSection({ data }: LegalContentSectionProps) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const visibleSections = useMemo(() => {
    if (!normalizedQuery) return data.sections;
    return data.sections.filter((section) => {
      const haystack = `${section.title} ${section.body}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [data.sections, normalizedQuery]);

  return (
    <section className="relative z-10 -mt-[min(391px,42vw)] pb-16 pt-14 sm:pb-20 sm:pt-20 lg:-mt-[391px]">
      <div className="info_container flex w-full min-w-0 flex-col gap-7 sm:gap-9">
        <LegalToolbar
          activeTabId={data.tabId}
          searchPlaceholder={data.search.placeholder}
          searchSubmitLabel={data.search.submitLabel}
          query={query}
          onQueryChange={setQuery}
        />

        <div className="flex w-full flex-col gap-[18px]">
          {visibleSections.length > 0 ? (
            visibleSections.map((section) => (
              <LegalSectionCard key={section.id} section={section} />
            ))
          ) : (
            <p className="rounded-2xl border border-n30 bg-n20 p-5 text-base text-n700">
              No matching sections for “{query.trim()}”.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
