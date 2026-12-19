import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import type { ServiceCardItem, ServicesCardsData } from "@/types/services/page";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  item: ServiceCardItem;
  assets: ServicesCardsData["assets"];
};

function ServiceListArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-6 shrink-0 rotate-90", className)}
      aria-hidden
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.2 6.73149L6.96565 10.9658C6.65365 11.2778 6.14646 11.2778 5.83447 10.9658C5.52247 10.6538 5.52247 10.1466 5.83447 9.83465L11.4344 4.23472C11.7464 3.92193 12.2536 3.92193 12.5656 4.23472L18.1655 9.83465C18.4775 10.1466 18.4775 10.6538 18.1655 10.9658C17.8535 11.2778 17.3463 11.2778 17.0343 10.9658L12.8 6.73149V19.2001C12.8 19.6417 12.4416 20.0001 12 20.0001C11.5584 20.0001 11.2 19.6417 11.2 19.2001V6.73149Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ServiceCard({ item, assets }: ServiceCardProps) {
  const {
    serviceLabel,
    title,
    description,
    href,
    imageReverse,
    subItems,
  } = item;

  const panel = (
    <div className="services-showcase-card__panel-shell min-h-[240px] flex-1 overflow-hidden rounded-3xl border border-[#f4f4f4] bg-white lg:min-h-[572px] lg:w-[705px] lg:shrink-0">
      <div className="services-showcase-card__panel flex min-h-full flex-col justify-center px-5 py-6 lg:min-h-[572px] lg:justify-start">
        <div className="flex flex-col gap-4 lg:gap-7">
          <div className="flex items-center gap-1">
            <Image
              src={assets.serviceBadge}
              alt=""
              width={18}
              height={18}
              className="service-showcase-card__badge size-[18px] shrink-0"
            />
            <span className="text-base font-medium text-[#13203b]">
              {serviceLabel}
            </span>
          </div>

          <div className="relative flex flex-col gap-8 lg:gap-[94px]">
            <div className="relative w-full max-w-[663px]">
              <div className="flex flex-col items-start gap-3 pr-14 text-left lg:pr-0">
                <h2 className="text-[clamp(1.75rem,4vw,48px)] leading-[1.2] font-headline text-[#13203b]">
                  {title}
                </h2>
                <p className="max-w-[547px] text-lg leading-[1.5] text-[#343e56]">
                  {description}
                </p>
              </div>
              <LinkTo
                href={href}
                className="service-showcase-card__cta absolute top-0 right-0 flex size-12 -translate-y-2 items-center justify-center overflow-hidden rounded-xl lg:-translate-y-[50px]"
                aria-label={`View ${title}`}
              >
                <span
                  aria-hidden
                  className="service-showcase-card__cta-bg service-showcase-card__cta-bg--base absolute inset-0 rounded-xl bg-[#f5f6f7]"
                />
                <span
                  aria-hidden
                  className="service-showcase-card__cta-bg service-showcase-card__cta-bg--brand absolute inset-0 rounded-xl bg-gradient-to-b from-[#1486ff] to-[#76b8ff] opacity-0"
                />
                <span className="service-showcase-card__cta-icon relative z-10 block size-6">
                  <Image
                    src={assets.linkArrowBlue}
                    alt=""
                    width={24}
                    height={24}
                    className="service-showcase-card__cta-arrow service-showcase-card__cta-arrow--blue size-6 rotate-[51deg]"
                  />
                  <Image
                    src={assets.linkArrowWhite}
                    alt=""
                    width={24}
                    height={24}
                    className="service-showcase-card__cta-arrow service-showcase-card__cta-arrow--white absolute inset-0 size-6 rotate-[51deg] opacity-0"
                  />
                </span>
              </LinkTo>
            </div>

            <ul className="flex flex-col gap-4">
              {subItems.map((subItem, index) => (
                <li key={subItem}>
                  <div className="group/subitem flex items-center gap-2 transition-transform duration-200 ease-out motion-safe:hover:translate-x-2">
                    <ServiceListArrow className="text-n50 transition-colors duration-200 group-hover/subitem:text-brand" />
                    <span className="text-lg font-medium text-black transition-colors duration-200 group-hover/subitem:text-n700">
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
        className="service-showcase-card__media-img object-cover"
        sizes="(max-width: 1024px) 100vw, 567px"
      />
    </div>
  );

  return (
    <article className="service-showcase-card group isolate flex max-w-full flex-col gap-4 overflow-hidden rounded-3xl border border-[#ebecef] bg-[#fafafb] p-4 lg:flex-row lg:items-stretch lg:gap-4">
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