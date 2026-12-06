"use client";

import { useState, type ReactNode } from "react";

import type {
  ProjectCategory,
  ProjectCategoryId,
  ProjectCardItem,
} from "@/types/projects/page";
import { cn } from "@/lib/utils";

type ProjectsCategoryFiltersProps = {
  categories: ProjectCategory[];
  items: ProjectCardItem[];
  children: (filteredItems: ProjectCardItem[]) => ReactNode;
};

export function ProjectsCategoryFilters({
  categories,
  items,
  children,
}: ProjectsCategoryFiltersProps) {
  const [activeId, setActiveId] = useState<ProjectCategoryId>("all");

  const filteredItems =
    activeId === "all"
      ? items
      : items.filter((item) => item.categoryIds.includes(activeId));

  return (
    <div className="flex w-full flex-col items-center gap-16">
      <div className="flex w-full max-w-[1202px] flex-col items-center gap-4">
        <div className="flex flex-wrap items-center justify-center gap-4">
          {categories.slice(0, 8).map((category) => (
            <FilterChip
              key={category.id}
              label={category.label}
              active={activeId === category.id}
              onClick={() => setActiveId(category.id)}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {categories.slice(8).map((category) => (
            <FilterChip
              key={category.id}
              label={category.label}
              active={activeId === category.id}
              onClick={() => setActiveId(category.id)}
            />
          ))}
        </div>
      </div>

      {children(filteredItems)}
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-[54px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl px-[26px] py-2 text-lg font-medium leading-[1.3]",
        active
          ? "bg-gradient-to-b from-[#1486ff] to-[#76b8ff] text-white shadow-[0px_0.9px_1px_rgba(101,76,255,0.04)] backdrop-blur-[30px]"
          : "border border-[#ececec] bg-[rgba(208,208,208,0.2)] text-[#222e48]",
      )}
    >
      {label}
    </button>
  );
}