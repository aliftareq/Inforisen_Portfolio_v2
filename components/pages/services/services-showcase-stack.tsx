"use client";

import { useRef, type ReactNode } from "react";

import { useServicesShowcaseScroll } from "@/hooks/use-services-showcase-scroll";

type ServicesShowcaseStackProps = {
  children: ReactNode;
};

export function ServicesShowcaseStack({ children }: ServicesShowcaseStackProps) {
  const stackRef = useRef<HTMLDivElement>(null);
  useServicesShowcaseScroll({ stackRef });

  return (
    <div ref={stackRef} className="services-showcase-stack pb-8 lg:pb-0">
      {children}
      <div
        aria-hidden
        className="services-showcase-stack__scroll-tail hidden lg:block"
      />
    </div>
  );
}