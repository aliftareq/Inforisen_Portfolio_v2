"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

import { LinkTo } from "@/components/shared/link-to";
import { useSectionScrollRef } from "@/components/shared/section-scroll-meta";
import { useServicesScroll } from "@/hooks/use-services-scroll";
import type { ServiceItem } from "@/types/home/services";
import { cn } from "@/lib/utils";
import "@/styles/services-featured.css";

type ServicesFeaturedPanelProps = {
  services: ServiceItem[];
  ctaArrowSrc: string;
  ctaButtonBgSrc: string;
};

function ServicePillCta({
  href,
  label,
  arrowSrc,
  buttonBgSrc,
  labelClassName,
  className,
  tabIndex,
  "aria-hidden": ariaHidden,
}: {
  href: string;
  label: string;
  arrowSrc: string;
  buttonBgSrc: string;
  labelClassName: string;
  className?: string;
  tabIndex?: number;
  "aria-hidden"?: boolean;
}) {
  return (
    <LinkTo
      href={href}
      tabIndex={tabIndex}
      aria-hidden={ariaHidden}
      className={cn(
        "service-pill-cta relative inline-grid h-[52px] grid-cols-[max-content_max-content] place-items-start leading-none",
        className,
      )}
    >
      <span className="relative col-1 row-1 h-[52px] w-[59.289px]">
        <span className="absolute inset-[-11.54%_-30.46%_-34.62%_-20.24%]">
          <Image
            src={arrowSrc}
            alt=""
            width={59}
            height={52}
            className="block size-full max-w-none"
          />
        </span>
      </span>
      <span className="relative col-1 row-1 ml-[47.08px] h-[52px] w-[163.917px]">
        <span className="absolute top-0 left-[6.91px] flex h-[52px] w-[157px] items-center justify-center">
          <span className="pointer-events-none absolute inset-[-11.54%_-7.64%_-34.62%_-6%]">
            <Image
              src={buttonBgSrc}
              alt=""
              width={157}
              height={52}
              className="block size-full max-w-none"
            />
          </span>
          <span
            className={cn(
              "service-pill-cta__label relative z-10 whitespace-nowrap text-base leading-[1.35] font-[510]",
              labelClassName,
            )}
          >
            {label}
          </span>
        </span>
      </span>
    </LinkTo>
  );
}

function ServiceCopyBlockInner({
  service,
  copyClass,
  isActive,
  titleId,
  ctaArrowSrc,
  ctaButtonBgSrc,
}: {
  service: ServiceItem;
  copyClass: string;
  isActive: boolean;
  titleId?: string;
  ctaArrowSrc: string;
  ctaButtonBgSrc: string;
}) {
  const positionLabel = String(service.position).padStart(2, "0");
  const totalLabel = String(service.total);

  return (
    <div
      className={cn(
        "services-featured-card__copy",
        copyClass,
        !isActive && "pointer-events-none max-lg:pointer-events-auto",
      )}
      aria-hidden={!isActive && copyClass === "" ? true : undefined}
    >
      <div className="services-featured-card__copy-body">
        <div className="flex flex-col gap-6">
          <p className="font-jakarta text-[28px] leading-none font-semibold text-white">
            <span>{positionLabel}</span>
            <span className="text-lg text-white/45"> / </span>
            <span className="text-lg">{totalLabel}</span>
          </p>
          <div className="services-featured-card__headline">
            <h3
              {...(titleId ? { id: titleId } : {})}
              className="font-jakarta text-[28px] leading-[1.5] font-semibold text-white"
            >
              {service.title}
            </h3>
            <p className="text-base leading-[1.5] font-normal text-[#e3e3e3]">
              {service.description}
            </p>
          </div>
        </div>

        <ul className="services-featured-card__tags">
          {service.tags.map((tag, tagIndex) => (
            <li key={`${tag}-${tagIndex}`}>
              <span className="services-featured-card__tag">{tag}</span>
            </li>
          ))}
        </ul>
      </div>

      <ServicePillCta
        href={service.cta.href}
        label={service.cta.label}
        arrowSrc={ctaArrowSrc}
        buttonBgSrc={ctaButtonBgSrc}
        labelClassName="text-black"
        tabIndex={isActive ? undefined : -1}
        aria-hidden={!isActive}
      />
    </div>
  );
}

const FEATURED_PREVIEW_W = 484;
const FEATURED_PREVIEW_H = 296;

function StackedPreviewCard({
  imageSrc,
  title,
  tiltClass,
}: {
  imageSrc: string;
  title: string;
  tiltClass: string;
}) {
  return (
    <div className={cn("stacked-card-preview__card-shell", tiltClass)}>
      <div className="stacked-card-preview__card">
        <Image
          src={imageSrc}
          alt=""
          width={FEATURED_PREVIEW_W}
          height={FEATURED_PREVIEW_H}
          className="stacked-card-preview__card-img"
          sizes="(max-width: 1024px) 92vw, 484px"
          unoptimized
          loading="eager"
          decoding="async"
        />
        <span className="sr-only">{title}</span>
      </div>
    </div>
  );
}

function StackedPreviewLayers({
  services,
  className,
}: {
  services: ServiceItem[];
  className?: string;
}) {
  const [first, second, third] = services;

  return (
    <div className={cn("stacked-card-preview", className)} aria-hidden>
      <div className="stacked-card-preview__layer stacked-card-preview__layer--back">
        {third ? (
          <StackedPreviewCard
            imageSrc={third.previewImageSrc}
            title={third.title}
            tiltClass="stacked-card-preview__card-shell--tilt-a"
          />
        ) : null}
      </div>
      <div className="stacked-card-preview__layer stacked-card-preview__layer--mid">
        {second ? (
          <StackedPreviewCard
            imageSrc={second.previewImageSrc}
            title={second.title}
            tiltClass="stacked-card-preview__card-shell--tilt-b"
          />
        ) : null}
      </div>
      <div className="stacked-card-preview__layer stacked-card-preview__layer--front">
        {first ? (
          <StackedPreviewCard
            imageSrc={first.previewImageSrc}
            title={first.title}
            tiltClass="stacked-card-preview__card-shell--tilt-a"
          />
        ) : null}
      </div>
    </div>
  );
}

function MobilePreviewCard({
  service,
  className,
}: {
  service: ServiceItem;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto h-[296px] w-full max-w-[484px] overflow-hidden rounded-xl border border-white",
        className,
      )}
    >
      <Image
        src={service.previewImageSrc}
        alt=""
        width={FEATURED_PREVIEW_W}
        height={FEATURED_PREVIEW_H}
        className="size-full object-cover"
        sizes="(max-width: 1024px) 92vw, 484px"
        unoptimized
        loading="eager"
        decoding="async"
      />
      <span className="sr-only">{service.title}</span>
    </div>
  );
}

export function ServicesFeaturedPanel({
  services,
  ctaArrowSrc,
  ctaButtonBgSrc,
}: ServicesFeaturedPanelProps) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useSectionScrollRef();
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const onActiveIndex = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  useServicesScroll({
    sectionRef: sectionRef ?? { current: null },
    rootRef,
    onActiveIndex: reduceMotion ? undefined : onActiveIndex,
  });

  const copyClasses = [
    "services-featured-card__copy--1",
    "services-featured-card__copy--2",
    "services-featured-card__copy--3",
  ] as const;

  const mobileList = (
    <div className="flex w-full min-w-0 flex-col gap-10 lg:hidden">
      {services.map((service, index) => (
        <div
          key={`mobile-${service.position}`}
          className="flex w-full min-w-0 flex-col items-stretch gap-[34px] rounded-[24px] bg-black p-6 lg:p-[34px]"
        >
          <ServiceCopyBlockInner
            service={service}
            copyClass=""
            isActive
            titleId={index === 0 ? "featured-service-title-mobile" : undefined}
            ctaArrowSrc={ctaArrowSrc}
            ctaButtonBgSrc={ctaButtonBgSrc}
          />
          <MobilePreviewCard service={service} />
        </div>
      ))}
    </div>
  );

  if (reduceMotion) {
    return mobileList;
  }

  return (
    <>
      {/* Desktop: scroll-driven single card */}
      <div
        ref={rootRef}
        className="services-featured-card hidden w-full min-w-0 flex-col items-stretch gap-[34px] rounded-[24px] bg-black p-6 lg:flex lg:flex-row lg:items-center lg:gap-[34px] lg:p-[34px]"
      >
        <div className="services-featured-card__copy-stack">
          {services.map((service, index) => (
            <ServiceCopyBlockInner
              key={service.position}
              service={service}
              copyClass={copyClasses[index]}
              isActive={activeIndex === index}
              titleId={index === 0 ? "featured-service-title" : undefined}
              ctaArrowSrc={ctaArrowSrc}
              ctaButtonBgSrc={ctaButtonBgSrc}
            />
          ))}
        </div>
        <StackedPreviewLayers services={services} />
      </div>

      {mobileList}
    </>
  );
}