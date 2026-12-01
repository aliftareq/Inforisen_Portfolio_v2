import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import { navbarData } from "@/data/shared/navbar";
import type { NavbarVariant } from "@/types/shared/navbar";
import { cn } from "@/lib/utils";

type NavbarProps = {
  className?: string;
  variant?: NavbarVariant;
};

export function Navbar({ className, variant = "default" }: NavbarProps) {
  const { logo, links, cta } = navbarData;
  const isOverlay = variant === "overlay";

  return (
    <header
      className={cn(
        "flex w-full justify-center",
        isOverlay
          ? "absolute inset-x-0 top-0 z-50 bg-transparent px-6 pt-9 pb-3 sm:px-10"
          : "relative bg-white px-6 pt-9 pb-3 sm:px-10",
        className,
      )}
    >
      <div className="flex w-full max-w-[1320px] items-center justify-between lg:h-[54px] lg:w-[1320px] lg:max-w-[1320px]">
        <LinkTo
          href={logo.href}
          className="relative flex shrink-0 items-center gap-2"
          aria-label={logo.alt}
        >
          <span className="flex shrink-0 items-center rounded-full bg-[#0474ea] p-2 shadow-[0_2px_3px_rgba(0,0,0,0.12)]">
            <Image
              src={logo.markSrc}
              alt=""
              width={25}
              height={24}
              className="h-[23.592px] w-[25.455px] object-cover"
              priority
            />
          </span>
          <Image
            src={
              isOverlay
                ? "/images/shared/footer-wordmark.png"
                : logo.wordmarkSrc
            }
            alt={logo.alt}
            width={163}
            height={38}
            className={cn(
              "h-[38px] w-[163px] object-cover",
              isOverlay
                ? "object-left"
                : "brightness-0",
            )}
            priority
          />
        </LinkTo>

        {links.length > 0 ? (
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <LinkTo
                key={link.href}
                href={link.href}
                className="text-[18px] font-[510] leading-[1.3] text-[#202020] transition-opacity hover:opacity-70"
              >
                {link.label}
              </LinkTo>
            ))}
          </nav>
        ) : null}

        <LinkTo
          href={cta.href}
          className={cn(
            "flex shrink-0 items-center gap-2 rounded-[11.435px] bg-white",
            "py-3 pl-3 pr-3.5",
            "shadow-[0_4.447px_6.671px_rgba(0,0,0,0.16)]",
            "transition-shadow hover:shadow-[0_6px_10px_rgba(0,0,0,0.18)]",
          )}
        >
          <span className="relative h-[30px] w-[36.687px] shrink-0 overflow-hidden">
            <Image
              src={cta.iconSrc}
              alt=""
              width={57}
              height={38}
              className="pointer-events-none absolute top-[-13.87%] left-[-27.5%] h-[127.02%] w-[155.31%] max-w-none object-cover"
            />
          </span>
          <span className="whitespace-nowrap text-[18px] font-[510] leading-[1.3] text-[#202020]">
            {cta.label}
          </span>
        </LinkTo>
      </div>
    </header>
  );
}
