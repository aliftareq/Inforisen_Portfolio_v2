"use client";

import Image from "next/image";
import { type FormEvent, useState } from "react";

import { LogoMark } from "@/components/shared/logo-mark";
import { SplitCtaSubmitButton } from "@/components/shared/split-cta-button";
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
    "logoWordmark" | "ctaArrow" | "ctaButtonBg"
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
      <div className="flex w-full items-center justify-center gap-2">
        <LogoMark className="rounded-lg bg-brand" priority aboveBlur />
        <Image
          src={assets.logoWordmark}
          alt="Inforisen"
          width={163}
          height={38}
          unoptimized
          className="h-[38px] w-[163px] object-contain"
        />
      </div>

      <form
        className="flex w-full max-w-[546px] flex-col items-center gap-6"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="flex w-full flex-col gap-4">
          <label className="flex w-full flex-col gap-3.5">
            <span className="text-base leading-[1.35] font-headline text-white">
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
              <span className="text-base leading-[1.35] font-headline text-white">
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
              <span className="text-base leading-[1.35] font-headline text-white">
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
            <span className="text-base leading-[1.35] font-headline text-white">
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
          <SplitCtaSubmitButton
            label={form.submitLabel}
            variant="white"
          />
        </div>
      </form>
    </div>
  );
}