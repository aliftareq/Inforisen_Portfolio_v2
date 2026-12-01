import Image from "next/image";

import { ContactForm } from "@/components/pages/homepage/contact-form";
import { LinkTo } from "@/components/shared/link-to";
import { contactData } from "@/data/home/contact";
import { cn } from "@/lib/utils";

type ContactSectionProps = {
  className?: string;
};

export function ContactSection({ className }: ContactSectionProps) {
  const { headline, highlights, person, form, assets } = contactData;

  return (
    <section
      id="contact"
      className={cn("relative w-full overflow-hidden text-white", className)}
      aria-labelledby="contact-section-title"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#050b14]" aria-hidden>
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover object-center"
        >
          <source src={assets.sectionBgVideo} type="video/mp4" />
        </video>
      </div>

      <div className="info_container relative z-10 flex min-h-[820px] w-full min-w-0 flex-col justify-center gap-12 overflow-x-clip py-16 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:py-[78px]">
        <div className="flex w-full max-w-[689px] flex-col gap-10 lg:gap-16">
          <div className="flex flex-col gap-7">
            <h2
              id="contact-section-title"
              className="text-[clamp(2.25rem,5vw,58px)] leading-[1.25] font-[510] text-white"
            >
              {headline.prefix}
              <span className="font-normal">{headline.mid}</span>
              <span className="font-script text-brand not-italic">
                {headline.accent}
              </span>
            </h2>
            <div className="relative h-px w-full max-w-[645px]">
              <Image
                src={assets.headlineLine}
                alt=""
                width={645}
                height={1}
                className="block h-px w-full max-w-none"
              />
            </div>
          </div>

          <ul className="flex flex-col gap-4">
            {highlights.map((item) => (
              <li key={item.id} className="flex items-center gap-4">
                <span className="flex size-6 shrink-0 rotate-90 items-center justify-center">
                  <Image
                    src={assets.bulletArrow}
                    alt=""
                    width={24}
                    height={24}
                    className="size-6"
                  />
                </span>
                <span className="text-base leading-[1.35] font-[510] capitalize text-white">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex w-full max-w-[569px] flex-col gap-4 sm:flex-row sm:items-stretch">
            <div className="relative h-[219px] w-full max-w-[231px] shrink-0 overflow-hidden rounded-2xl border-[5px] border-white bg-[#c3e0ff]">
              <div className="absolute top-[9px] left-[39px] h-[208px] w-[143px] overflow-hidden">
                <Image
                  src={assets.contactPhoto}
                  alt=""
                  width={143}
                  height={208}
                  className="absolute -top-[2.64%] -left-[12.45%] h-[102.64%] w-[119.36%] max-w-none object-cover"
                />
              </div>
            </div>
            <div className="flex min-h-[219px] flex-1 flex-col justify-between rounded-2xl bg-white px-6 py-[22px] text-[#222e48]">
              <div className="flex flex-col gap-1.5">
                <p className="text-xl leading-[1.5] font-medium text-black">
                  {person.name}
                </p>
                <p className="text-base leading-[1.35] font-[510] text-[#4f586d]">
                  {person.role}
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <div className="relative h-px w-full">
                  <Image
                    src={assets.cardDivider}
                    alt=""
                    width={274}
                    height={1}
                    className="block h-px w-full max-w-none"
                  />
                </div>
                <LinkTo
                  href={person.phoneHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Image
                    src={assets.whatsappIcon}
                    alt=""
                    width={28}
                    height={28}
                    className="size-7 shrink-0"
                  />
                  <span className="text-lg leading-[1.3] font-[510] text-black">
                    {person.phone}
                  </span>
                </LinkTo>
              </div>
            </div>
          </div>
        </div>

        <ContactForm
          form={form}
          assets={{
            logoIcon: assets.logoIcon,
            logoWordmark: assets.logoWordmark,
            ctaArrow: assets.ctaArrow,
            ctaButtonBg: assets.ctaButtonBg,
          }}
          className="shrink-0 lg:max-w-[602px]"
        />
      </div>
    </section>
  );
}