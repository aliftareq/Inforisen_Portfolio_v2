import type { ReactNode } from "react";

type ServicesShowcaseStackProps = {
  children: ReactNode;
};

export function ServicesShowcaseStack({ children }: ServicesShowcaseStackProps) {
  return (
    <div className="services-showcase-stack pb-8 lg:pb-0">
      {children}
      <div
        aria-hidden
        className="services-showcase-stack__scroll-tail hidden lg:block"
      />
    </div>
  );
}