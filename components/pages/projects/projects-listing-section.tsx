"use client";

import { projectsPageData } from "@/data/projects/page";

import { ProjectCard } from "./project-card";
import { ProjectsCategoryFilters } from "./projects-category-filters";

export function ProjectsListingSection() {
  const { listing } = projectsPageData;

  return (
    <section className="relative z-10 w-full bg-transparent pt-8 lg:-mt-[495px] lg:pt-[60px] lg:pb-[100px]">
      <div className="info_container">
        <ProjectsCategoryFilters
          categories={listing.categories}
          items={listing.items}
        >
          {(filteredItems) => (
            <ul className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
              {filteredItems.map((item) => (
                <li key={item.id}>
                  <ProjectCard item={item} assets={listing.assets} />
                </li>
              ))}
            </ul>
          )}
        </ProjectsCategoryFilters>
      </div>
    </section>
  );
}