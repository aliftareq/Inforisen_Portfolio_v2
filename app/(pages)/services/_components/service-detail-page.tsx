import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import { Navbar } from "@/components/shared/navbar";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { floatingNavbarChromeClassName } from "@/lib/floating-navbar-chrome";
import type { ServiceDetail } from "@/data/services/details";

const cardsBase = "/images/pages/services/cards";
const heroBase = "/images/pages/services/hero";

type ServiceDetailPageProps = {
  service: ServiceDetail;
};

export function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const { title, description, subItems } = service;

  return (
    <div className="grid flex-1 grid-cols-1">
      <div className="col-start-1 row-start-1 flex flex-col bg-white">
        <section className="relative overflow-hidden bg-[#f4f6fa] pb-16 pt-28 md:pb-24 md:pt-32">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-6 lg:flex-row lg:items-center lg:gap-16">
            <div className="flex flex-1 flex-col gap-6">
              <nav className="flex items-center gap-2 text-sm text-[#5c6578]">
                <LinkTo href="/" className="hover:text-brand">
                  Home
                </LinkTo>
                <Image
                  src={`${heroBase}/breadcrumb-arrow.svg`}
                  alt=""
                  width={16}
                  height={16}
                  className="opacity-60"
                  aria-hidden
                />
                <LinkTo href="/services" className="hover:text-brand">
                  Services
                </LinkTo>
                <Image
                  src={`${heroBase}/breadcrumb-arrow.svg`}
                  alt=""
                  width={16}
                  height={16}
                  className="opacity-60"
                  aria-hidden
                />
                <span className="text-[#1a1f2c]">{title}</span>
              </nav>
              <h1 className="text-4xl font-medium tracking-tight text-[#1a1f2c] md:text-5xl">
                {title}
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-[#5c6578]">
                {description}
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <SplitCtaButton href="/contact" label="Start Your Project" />
                <SplitCtaButton
                  href="/services"
                  label="All Services"
                  variant="white"
                />
              </div>
            </div>
            <div className="relative mx-auto aspect-[4/3] w-full max-w-lg lg:mx-0">
              <Image
                src={`${cardsBase}/service-preview.png`}
                alt=""
                fill
                className="rounded-2xl object-cover shadow-lg"
                sizes="(max-width: 1024px) 100vw, 512px"
                priority
              />
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1200px] px-6 py-16 md:py-20">
          <h2 className="text-2xl font-medium text-[#1a1f2c] md:text-3xl">
            What we deliver
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {subItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-[#e8ecf2] bg-white p-5 text-[#3d4659]"
              >
                <Image
                  src={`${cardsBase}/list-arrow.svg`}
                  alt=""
                  width={24}
                  height={24}
                  className="mt-0.5 shrink-0"
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <Navbar floating className={floatingNavbarChromeClassName} />
    </div>
  );
}