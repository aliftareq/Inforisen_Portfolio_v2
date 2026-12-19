"use client";

import Image from "next/image";

import { cn } from "@/lib/utils";

type ServicesBenefitCardProps = {
  title: string;
  description: string;
  iconSrc: string;
  active: boolean;
  onToggle: () => void;
};

export function ServicesBenefitCard({
  title,
  description,
  iconSrc,
  active,
  onToggle,
}: ServicesBenefitCardProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      aria-pressed={active}
      onClick={onToggle}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onToggle();
      }}
      className={cn(
        "group relative min-h-[340px] overflow-hidden rounded-3xl border border-[#e6f1ff] bg-[#f4f8ff]",
        "transition-[border-color] duration-500 ease-out",
        "cursor-pointer outline-none lg:cursor-default",
        "focus-visible:ring-2 focus-visible:ring-[#7cbbff] focus-visible:ring-offset-2",
        "max-lg:active:border-transparent lg:group-hover:border-transparent",
        active && "max-lg:border-transparent",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 origin-top scale-y-0",
          "[background:linear-gradient(180deg,#033064_8.35%,#7cbbff_81.14%)]",
          "transition-transform duration-500 ease-out will-change-transform",
          "lg:group-hover:scale-y-100 max-lg:group-active:scale-y-100",
          "motion-reduce:transition-none motion-reduce:lg:group-hover:scale-y-100",
          active && "max-lg:scale-y-100",
        )}
      />
      <div className="relative z-10 flex min-h-[340px] flex-col items-center justify-center p-8 text-center">
        <div className="relative mb-6 h-[70px] w-[72px]">
          <Image src={iconSrc} alt="" fill className="object-contain" />
        </div>
        <h3
          className={cn(
            "mb-3 text-2xl font-headline leading-[1.25] text-black transition-colors duration-500 ease-out",
            "lg:group-hover:text-white max-lg:group-active:text-white",
            active && "max-lg:text-white",
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "max-w-[492px] text-base leading-[1.35] text-[#343e56] transition-colors duration-500 ease-out",
            "lg:group-hover:text-white max-lg:group-active:text-white",
            active && "max-lg:text-white",
          )}
        >
          {description}
        </p>
      </div>
    </article>
  );
}