import Image from "next/image";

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
      className="relative size-[38px] shrink-0 overflow-hidden rounded-full bg-white"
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
      className={cn(
        "relative mt-auto overflow-visible px-5 pb-5 pt-[clamp(2rem,calc(49px*100vw/1880px),49px)]",
        "min-[1024px]:px-3 min-[1024px]:pb-3",
        "min-[1280px]:px-4 min-[1280px]:pb-4",
        "min-[1440px]:px-5 min-[1440px]:pb-5",
        className,
      )}
    >
      <div className="relative w-full [container-type:inline-size]">
        <FooterScrollTop
          arrowSrc={assets.scrollTopArrowSrc}
          dotSrc={assets.scrollTopDotSrc}
        />
        <div
          className={cn(
            "relative w-full overflow-hidden text-white",
            "rounded-[48px] lg:rounded-[36px] min-[1440px]:rounded-[48px]",
          )}
        >
        <div className="pointer-events-none absolute inset-0 -z-10 min-h-[600px]">
          <Image
            src={assets.backgroundSrc}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[center_top]"
          />
        </div>

        <div className="relative mx-auto flex w-full max-w-[1320px] flex-col gap-[38px] px-6 pt-[98px] pb-12 sm:px-10 lg:px-0">
        <div className="flex flex-col gap-12 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex max-w-[276px] flex-col justify-between gap-10">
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

            <div className="flex flex-col gap-4 pb-6">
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

          <div className="flex flex-col gap-5">
            <p className="text-lg font-headline leading-[1.3] text-white">{services.title}</p>
            <div className="flex flex-col gap-8 sm:flex-row sm:gap-8">
              {services.columns.map((column, columnIndex) => (
                <ul key={columnIndex} className="flex flex-col gap-4">
                  {column.map((link) => (
                    <li key={link.href}>
                      <LinkTo
                        href={link.href}
                        className="text-base font-headline leading-[1.35] text-n40 transition-colors hover:text-white"
                      >
                        {link.label}
                      </LinkTo>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <p className="text-lg font-headline leading-[1.3] text-white">{quickLinks.title}</p>
            <ul className="flex flex-col gap-4">
              {quickLinks.links.map((link) => (
                <li key={link.href}>
                  <LinkTo
                    href={link.href}
                    className="text-base font-headline leading-[1.35] text-n40 transition-colors hover:text-white"
                  >
                    {link.label}
                  </LinkTo>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex w-full max-w-[252px] flex-col justify-between gap-10">
            <div className="flex flex-col gap-5">
              <p className="text-lg font-headline leading-[1.3] text-white">{contact.title}</p>
              <ul className="flex flex-col gap-3">
                {contact.items.map((item) => (
                  <li key={item.href}>
                    <LinkTo
                      href={item.href}
                      className="flex items-center gap-2 text-base leading-[1.35] text-white transition-opacity hover:opacity-80"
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
          <div className="flex w-full flex-col items-stretch justify-between gap-6 rounded-[20px] border border-[rgba(196,196,196,0.2)] bg-gradient-to-b from-[rgba(128,128,128,0.14)] to-[rgba(136,136,136,0.14)] py-5 pl-7 pr-5 lg:flex-row lg:items-center">
            <div className="text-[28px] font-headline leading-[1.4] tracking-[-0.64px] text-white sm:text-[32px]">
              <p className="mb-0 whitespace-pre-wrap">{cta.headingLine1}</p>
              <p>
                {cta.headingPrefix}
                <span className="text-brand">{cta.headingHighlight}</span>
                {cta.headingSuffix}
              </p>
            </div>
            <LinkTo
              href={cta.href}
              className="flex h-[118px] w-full max-w-[159px] shrink-0 flex-col items-center justify-center gap-3 self-center rounded-[20px] bg-gradient-to-b from-[rgba(20,134,255,0.95)] via-[rgba(121,184,255,0.95)] to-[rgba(125,192,255,0.95)] p-8 transition-opacity hover:opacity-95 lg:self-auto"
            >
              <Image src={cta.iconSrc} alt="" width={24} height={24} className="size-6" />
              <span className="whitespace-nowrap text-base leading-[1.35] text-white">
                {cta.buttonLabel}
              </span>
            </LinkTo>
          </div>
        </div>

        <div className="flex w-full flex-col gap-7">
          <div className="relative aspect-[1320/223] w-full opacity-20">
            <Image
              src={assets.watermarkSrc}
              alt=""
              fill
              sizes="(max-width: 1320px) 100vw, 1320px"
              className="pointer-events-none object-cover object-center"
            />
          </div>
          <div className="flex w-full flex-col items-start justify-between gap-4 rounded-2xl bg-[rgba(125,125,125,0.23)] px-7 py-[18px] text-sm text-white lg:flex-row lg:items-center">
            <p className="leading-[1.35]">
              <span>{legal.copyrightPrefix} </span>
              <span className="font-semibold">{legal.brandName} </span>
              <span>{legal.copyrightSuffix}</span>
            </p>
            <nav aria-label="Legal" className="flex flex-wrap gap-6">
              {legal.links.map((link) => (
                <LinkTo
                  key={link.href}
                  href={link.href}
                  className="text-sm font-headline leading-[1.35] text-white transition-opacity hover:opacity-80"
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