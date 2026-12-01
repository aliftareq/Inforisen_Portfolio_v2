"use client";

import Image from "next/image";
import { type FormEvent, useState } from "react";

import type { ContactData } from "@/types/home/contact";
import { cn } from "@/lib/utils";

/** 26117:62277 — glass field */
const fieldClassName =
  "h-14 w-full rounded-[12px] border-[0.5px] border-solid border-[rgba(255,255,255,0.35)] bg-[rgba(187,187,187,0.28)] px-4 text-base text-white outline-none backdrop-blur-[35px] placeholder:text-white/50 focus:border-[rgba(255,255,255,0.55)]";

/** 26117:62266 — form glass panel */
const formPanelClassName =
  "rounded-[20px] border-[0.5px] border-solid border-[rgba(255,255,255,0.22)] bg-[rgba(96,96,96,0.26)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)] backdrop-blur-[35px] supports-[backdrop-filter]:bg-[rgba(96,96,96,0.22)]";

type ContactFormProps = {
  form: ContactData["form"];
  assets: Pick<
    ContactData["assets"],
    "logoIcon" | "logoWordmark" | "ctaArrow" | "ctaButtonBg"
  >;
  className?: string;
};

export function ContactForm({ form, assets, className }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div
      className={cn(
        "isolate flex w-full max-w-[602px] flex-col items-center gap-8 p-7",
        formPanelClassName,
        className,
      )}
    >
      {/* 26117:62267 — logo row, centered in 602px panel */}
      <div className="flex w-full items-center justify-center gap-2">
        <span className="flex items-center rounded-lg bg-brand p-2 shadow-[0px_2px_3px_rgba(0,0,0,0.12)]">
          <Image
            src={assets.logoIcon}
            alt=""
            width={25}
            height={24}
            className="h-[23.592px] w-[25.455px] object-cover"
          />
        </span>
        <Image
          src={assets.logoWordmark}
          alt="Inforisen"
          width={163}
          height={38}
          className="h-[38px] w-[163px] object-cover"
        />
      </div>

      {/* 26117:62273 */}
      <form
        className="flex w-full max-w-[546px] flex-col items-center gap-6"
        onSubmit={handleSubmit}
        noValidate
      >
        {/* 26117:62274 — fields */}
        <div className="flex w-full flex-col gap-4">
          <label className="flex w-full flex-col gap-3.5">
            <span className="text-base leading-[1.35] font-[510] text-white">
              {form.fullNameLabel}
            </span>
            <input
              type="text"
              name="fullName"
              autoComplete="name"
              className={fieldClassName}
              suppressHydrationWarning
            />
          </label>

          <div className="flex w-full gap-3">
            <label className="flex min-w-0 flex-1 flex-col gap-3.5">
              <span className="text-base leading-[1.35] font-[510] text-white">
                {form.emailLabel}
                <span className="text-[#1687ff]">*</span>
              </span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                className={fieldClassName}
                suppressHydrationWarning
              />
            </label>
            <label className="flex min-w-0 flex-1 flex-col gap-3.5">
              <span className="text-base leading-[1.35] font-[510] text-white">
                {form.whatsappLabel}
              </span>
              <input
                type="tel"
                name="whatsapp"
                autoComplete="tel"
                className={fieldClassName}
                suppressHydrationWarning
              />
            </label>
          </div>

          <label className="flex w-full flex-col gap-3.5">
            <span className="text-base leading-[1.35] font-[510] text-white">
              {form.projectDetailsLabel}
              <span className="text-[#1687ff]">*</span>
            </span>
            <textarea
              name="projectDetails"
              required
              className={cn(
                fieldClassName,
                "h-[203px] resize-none py-3 leading-[1.35]",
              )}
              suppressHydrationWarning
            />
          </label>
        </div>

        <div className="flex w-full flex-col items-center gap-2">
          {submitted ? (
            <p className="text-sm text-white/90" role="status">
              Thanks — we&apos;ll be in touch soon.
            </p>
          ) : null}
          {/* 26117:62288 */}
          <button
            type="submit"
            className="relative inline-grid h-[52px] grid-cols-[max-content_max-content] place-items-start leading-none"
          >
            <span className="relative col-1 row-1 h-[52px] w-[64.628px]">
              <span className="absolute inset-[-11.54%_-19.68%_-34.62%_-18.57%]">
                <Image
                  src={assets.ctaArrow}
                  alt=""
                  width={89}
                  height={76}
                  className="block size-full max-w-none"
                />
              </span>
            </span>
            <span className="relative col-1 row-1 ml-[51.32px] h-[52px] w-[178.678px]">
              <span className="absolute top-0 left-[2.68px] h-[52px] w-[176px]">
                <span className="pointer-events-none absolute inset-[-11.54%_-6.82%_-34.62%_-5.36%]">
                  <Image
                    src={assets.ctaButtonBg}
                    alt=""
                    width={176}
                    height={52}
                    className="block size-full max-w-none"
                  />
                </span>
                <span className="absolute top-1/2 left-[calc(50%-51.66px)] -translate-y-1/2 whitespace-nowrap text-base leading-[1.5] font-medium text-black">
                  {form.submitLabel}
                </span>
              </span>
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}