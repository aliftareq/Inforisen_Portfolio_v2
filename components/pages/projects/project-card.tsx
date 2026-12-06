import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import type { ProjectCardItem, ProjectsPageData } from "@/types/projects/page";

type ProjectCardProps = {
  item: ProjectCardItem;
  assets: ProjectsPageData["listing"]["assets"];
};

export function ProjectCard({ item, assets }: ProjectCardProps) {
  const imageSrc = item.imageSrc ?? assets.previewImage;

  return (
    <article className="flex flex-col gap-4 rounded-3xl border border-[#ebecef] bg-[#fafafb] p-4">
      <div className="relative h-[240px] overflow-hidden rounded-3xl bg-[#d9d9d9] sm:h-[300px] lg:h-[350px]">
        <Image
          src={imageSrc}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 652px"
        />
      </div>

      <div className="relative rounded-3xl border border-[#f4f4f4] bg-white px-5 py-6">
        <LinkTo
          href={item.href}
          className="absolute right-5 top-[14px] flex size-12 items-center justify-center rounded-xl bg-gradient-to-b from-[#1486ff] to-[#76b8ff]"
          aria-label={`View ${item.title}`}
        >
          <Image
            src={assets.linkArrowWhite}
            alt=""
            width={24}
            height={24}
            className="size-6 rotate-[51deg]"
          />
        </LinkTo>

        <div className="flex min-h-[160px] flex-col justify-between gap-7 pr-14">
          <div className="flex items-center gap-1">
            <Image
              src={assets.serviceBadge}
              alt=""
              width={18}
              height={18}
              className="size-[18px] shrink-0"
            />
            <span className="text-base font-medium leading-[1.35] text-[#13203b]">
              {item.serviceLabel}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-medium leading-[1.25] text-[#13203b]">
              {item.title}
            </h2>
            <p className="max-w-[547px] text-base leading-[1.35] text-[#222e48]">
              {item.description}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}