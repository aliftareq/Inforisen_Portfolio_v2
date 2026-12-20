import Image from "next/image";

import { FooterBackground } from "@/components/shared/footer-background";
import { FooterScrollTop } from "@/components/shared/footer-scroll-top";
import { LogoMark } from "@/components/shared/logo-mark";
import { LinkTo } from "@/components/shared/link-to";
import { footerData } from "@/data/shared/footer";
import type { FooterIconLink } from "@/types/shared/footer";
import { cn } from "@/lib/utils";

type FooterProps = {
  className?: string;
};

function FooterIconButton({ item }: { item: FooterIconLink }) {
  const isExternal = item.href.startsWith("http");

  return (
    <LinkTo
      href={item.href}
      aria-label={item.label}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : undefined)}
      className="relative size-11 shrink-0 overflow-hidden rounded-full bg-white sm:size-[38px]"
    >
      <span
        className={cn(
          "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden",
          item.imageClassName ? "h-[20.727px] w-[21px]" : "size-[24.182px]",
        )}
      >
        <Image
          src={item.iconSrc}
          alt=""
          width={40}
          height={40}
          className={cn(
            item.imageClassName ?? "size-full max-w-none object-contain",
          )}
        />
      </span>
    </LinkTo>
  );
}

export function Footer({ className }: FooterProps) {
  const {
    assets,
    logo,
    aiDiscovery,
    services,
    quickLinks,
    contact,
    social,
    cta,
    legal,
  } = footerData;

  return (
    <footer
      data-bottom-nav-surface="dark"
      className={cn(
        "relative mt-auto overflow-visible px-5 pb-5 pt-[clamp(2rem,calc(49px*100vw/1880px),49px)]",
        "max-sm:px-3 max-sm:pb-[max(0.75rem,env(safe-area-inset-bottom))]",
        "min-[1024px]:px-3 min-[1024px]:pb-3",
        "min-[1280px]:px-4 min-[1280px]:pb-4",
        "min-[1440px]:px-5 min-[1440px]:pb-5",
        className,
      )}
    >
      <div className="relative w-full [container-type:inline-size]">
        <div className="relative isolate w-full text-white">
          <FooterScrollTop arrowSrc={assets.scrollTopArrowSrc} />
          <FooterBackground />

          <div className="relative z-[1] mx-auto flex w-full max-w-[1320px] flex-col gap-[38px] px-6 pb-12 pt-14 max-sm:gap-8 max-sm:px-4 max-sm:pb-10 sm:px-6 sm:pt-[4.25rem] lg:px-6 lg:pt-[98px] xl:px-0 xl:pt-[106px]">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 md:gap-x-12 lg:grid-cols-[276px_minmax(0,1fr)_auto_252px] lg:items-start lg:gap-x-6 xl:gap-x-10">
          <div className="flex max-w-[276px] flex-col justify-between gap-10 max-sm:max-w-none sm:col-span-1 sm:max-w-none">
            <div className="flex flex-col gap-5">
              <LinkTo
                href={logo.href}
                className="flex items-center gap-2"
                aria-label={logo.alt}
              >
                <LogoMark />
                <span className="relative h-8 w-[163px] overflow-hidden">
                  <Image
                    src={assets.logoWordmarkSrc}
                    alt={logo.alt}
                    width={163}
                    height={32}
                    className="absolute top-[-35.53%] left-[0.28%] h-[169.79%] w-full max-w-none object-cover"
                  />
                </span>
              </LinkTo>
              <p className="text-sm leading-[1.6] text-white">{logo.description}</p>
            </div>

            <div className="flex flex-col gap-4 pb-6 max-sm:pb-2">
              <p className="text-lg font-semibold leading-normal text-white">
                {aiDiscovery.title}
              </p>
              <div className="flex items-center gap-2.5">
                {aiDiscovery.items.map((item) => (
                  <FooterIconButton key={item.href} item={item} />
                ))}
              </div>
            </div>
          </div>

            <div className="flex min-w-0 flex-col gap-5">
              <p className="text-lg font-headline leading-[1.3] text-white">{services.title}</p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-0 md:flex md:flex-row md:gap-8">
                {services.columns.map((column, columnIndex) => (
                  <ul key={columnIndex} className="flex min-w-0 flex-col gap-4">
                    {column.map((link) => (
                      <li key={link.href}>
                        <LinkTo
                          href={link.href}
                          className="inline-block py-1 text-base font-headline leading-[1.35] text-n40 transition-colors hover:text-white md:whitespace-nowrap lg:inline lg:py-0 lg:whitespace-nowrap"
                        >
                          {link.label}
                        </LinkTo>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-5 sm:col-span-1">
              <p className="text-lg font-headline leading-[1.3] text-white">{quickLinks.title}</p>
              <ul className="flex flex-col gap-4">
                {quickLinks.links.map((link) => (
                  <li key={link.href}>
                    <LinkTo
                      href={link.href}
                      className="inline-block py-1 text-base font-headline leading-[1.35] text-n40 transition-colors hover:text-white md:whitespace-nowrap lg:inline lg:py-0 lg:whitespace-nowrap"
                    >
                      {link.label}
                    </LinkTo>
                  </li>
                ))}
              </ul>
            </div>

          <div className="flex w-full flex-col justify-between gap-10 sm:col-span-1 sm:max-w-none lg:max-w-[252px]">
            <div className="flex flex-col gap-5">
              <p className="text-lg font-headline leading-[1.3] text-white">{contact.title}</p>
              <ul className="flex flex-col gap-3">
                {contact.items.map((item) => (
                  <li key={item.href}>
                    <LinkTo
                      href={item.href}
                      className="flex items-center gap-2 py-1 text-base leading-[1.35] text-white transition-opacity hover:opacity-80 lg:py-0"
                    >
                      <Image
                        src={item.iconSrc}
                        alt=""
                        width={20}
                        height={20}
                        className="size-5 shrink-0"
                      />
                      <span>{item.label}</span>
                    </LinkTo>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-lg font-medium leading-[1.6] text-white">{social.title}</p>
              <div className="flex flex-wrap items-center gap-2">
                {social.items.map((item) => (
                  <FooterIconButton key={item.href} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="w-full">
          <div className="flex w-full flex-col items-stretch gap-5 rounded-[20px] border border-[rgba(196,196,196,0.2)] bg-gradient-to-b from-[rgba(128,128,128,0.14)] to-[rgba(136,136,136,0.14)] p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-5 sm:pl-7 sm:pr-5">
            <div className="min-w-0 flex-1 text-[clamp(1.25rem,6vw,1.625rem)] font-headline leading-[1.35] tracking-[-0.64px] text-white sm:text-[28px] sm:leading-[1.4] lg:text-[32px]">
              <p className="mb-0 whitespace-pre-wrap">{cta.headingLine1}</p>
              <p>
                {cta.headingPrefix}
                <span className="text-brand">{cta.headingHighlight}</span>
                {cta.headingSuffix}
              </p>
            </div>
            <LinkTo
              href={cta.href}
              className="flex h-14 w-full shrink-0 flex-row items-center justify-center gap-3 rounded-2xl bg-gradient-to-b from-[rgba(20,134,255,0.95)] via-[rgba(121,184,255,0.95)] to-[rgba(125,192,255,0.95)] p-0 transition-opacity hover:opacity-95 sm:h-[118px] sm:w-[159px] sm:flex-col sm:gap-3 sm:rounded-[20px] sm:p-8"
            >
              <Image
                src={cta.iconSrc}
                alt=""
                width={24}
                height={24}
                className="size-5 sm:size-6"
              />
              <span className="whitespace-nowrap text-sm leading-[1.35] text-white sm:text-base">
                {cta.buttonLabel}
              </span>
            </LinkTo>
          </div>
        </div>

        <div className="flex w-full flex-col gap-5 sm:gap-7">
          <div className="relative aspect-[1320/223] w-full opacity-20">
            <Image
              src={assets.watermarkSrc}
              alt=""
              fill
              sizes="(max-width: 1320px) 100vw, 1320px"
              className="pointer-events-none object-cover object-center"
            />
          </div>
          <div className="flex w-full flex-col items-center justify-between gap-4 rounded-2xl bg-[rgba(125,125,125,0.23)] px-3 py-[18px] text-center text-sm text-white max-sm:text-center sm:px-6 lg:flex-row lg:items-center lg:px-7 lg:text-left">
            <p className="leading-[1.35]">
              <span>{legal.copyrightPrefix} </span>
              <span className="font-semibold">{legal.brandName} </span>
              <span>{legal.copyrightSuffix}</span>
            </p>
            <nav
              aria-label="Legal"
              className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-x-6 sm:gap-y-2 lg:justify-end"
            >
              {legal.links.map((link) => (
                <LinkTo
                  key={link.href}
                  href={link.href}
                  className="inline-block py-1 text-sm font-headline leading-[1.35] text-white transition-opacity hover:opacity-80 lg:py-0"
                >
                  {link.label}
                </LinkTo>
              ))}
            </nav>
          </div>
        </div>
      </div>
      </div>
      </div>
    </footer>
  );
}