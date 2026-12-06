import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import type { ServiceCardItem, ServicesCardsData } from "@/types/services/page";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  item: ServiceCardItem;
  assets: ServicesCardsData["assets"];
};

export function ServiceCard({ item, assets }: ServiceCardProps) {
  const {
    serviceLabel,
    title,
    description,
    href,
    imageReverse,
    featured,
    subItems,
  } = item;

  const panel = (
    <div className="services-showcase-card__panel-shell min-h-[240px] flex-1 overflow-hidden rounded-3xl border border-[#f4f4f4] bg-white lg:min-h-[572px] lg:w-[705px] lg:shrink-0">
      <div className="services-showcase-card__panel flex min-h-full flex-col justify-center px-5 py-6 lg:min-h-[572px] lg:justify-start lg:px-5 lg:py-8 lg:pb-10">
        <div className="flex flex-col gap-7">
          <div className="flex items-center gap-1">
            <Image
              src={assets.serviceBadge}
              alt=""
              width={18}
              height={18}
              className="size-[18px] shrink-0"
            />
            <span className="text-base font-medium text-[#13203b]">
              {serviceLabel}
            </span>
          </div>

          <div className="relative flex flex-col gap-12 lg:gap-[94px]">
            <div className="relative flex flex-col items-start gap-3 text-left">
              <h2 className="text-[clamp(1.75rem,4vw,48px)] leading-[1.2] font-[590] text-[#13203b]">
                {title}
              </h2>
              <p className="max-w-[547px] text-lg leading-[1.5] text-[#343e56]">
                {description}
              </p>
              <LinkTo
                href={href}
                className={cn(
                  "absolute right-0 -top-2 flex size-12 items-center justify-center rounded-xl lg:-top-12",
                  featured
                    ? "bg-gradient-to-b from-[#1486ff] to-[#76b8ff]"
                    : "bg-[#f5f6f7]",
                )}
                aria-label={`View ${title}`}
              >
                <Image
                  src={
                    featured ? assets.linkArrowWhite : assets.linkArrowBlue
                  }
                  alt=""
                  width={24}
                  height={24}
                  className="size-6 rotate-[51deg]"
                />
              </LinkTo>
            </div>

            <ul className="flex flex-col gap-4">
              {subItems.map((subItem, index) => (
                <li key={subItem}>
                  <div className="flex items-center gap-2">
                    <Image
                      src={assets.listArrow}
                      alt=""
                      width={24}
                      height={24}
                      className="size-6 rotate-90"
                    />
                    <span className="text-lg font-medium text-black">
                      {subItem}
                    </span>
                  </div>
                  {index < subItems.length - 1 ? (
                    <Image
                      src={assets.listDivider}
                      alt=""
                      width={663}
                      height={2}
                      className="mt-4 h-px w-full max-w-none"
                    />
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const imageBlock = (
    <div className="services-showcase-card__media relative min-h-[240px] flex-1 overflow-hidden rounded-3xl bg-[#d9d9d9] lg:min-h-[572px]">
      <Image
        src={assets.previewImage}
        alt=""
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 567px"
      />
    </div>
  );

  return (
    <article
      className={cn(
        "services-showcase-card isolate flex flex-col gap-4 overflow-hidden rounded-3xl border border-[#ebecef] bg-[#fafafb] p-4 lg:flex-row lg:items-stretch lg:gap-4",
        featured && "shadow-[0px_2px_6px_rgba(0,0,0,0.12)]",
      )}
    >
      {imageReverse ? (
        <>
          {panel}
          {imageBlock}
        </>
      ) : (
        <>
          {imageBlock}
          {panel}
        </>
      )}
    </article>
  );
}