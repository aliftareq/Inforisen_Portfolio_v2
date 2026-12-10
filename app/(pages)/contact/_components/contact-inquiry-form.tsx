"use client";

import Image from "next/image";
import { type FormEvent, useState } from "react";

import { LinkTo } from "@/components/shared/link-to";
import { splitCtaPresets } from "@/lib/split-cta-presets";
import type { ContactPageData } from "@/types/contact/page";
import { cn } from "@/lib/utils";

const fieldShellClassName =
  "flex h-14 w-full items-center rounded-xl border border-[#dfe0e4] px-4 text-lg text-[#202020] outline-none sm:h-[66px]";

const inputClassName =
  "h-full w-full bg-transparent text-lg leading-[1.5] text-[#202020] placeholder:text-[#798090] outline-none";

type ContactInquiryFormProps = {
  form: ContactPageData["form"];
  selectArrowSrc: string;
  className?: string;
};

export function ContactInquiryForm({
  form,
  selectArrowSrc,
  className,
}: ContactInquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form
      className={cn("flex w-full flex-col gap-6 sm:gap-8", className)}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="flex flex-col gap-4">
        <label className="flex flex-col gap-3">
          <span className="text-lg font-[510] leading-[1.3] text-[#202020]">
            {form.fullNameLabel}
          </span>
          <span className={fieldShellClassName}>
            <input
              type="text"
              name="fullName"
              autoComplete="name"
              placeholder={form.fullNamePlaceholder}
              className={inputClassName}
              suppressHydrationWarning
            />
          </span>
        </label>

        <div className="flex flex-col gap-4 sm:flex-row sm:gap-4">
          <label className="flex min-w-0 flex-1 flex-col gap-3">
            <span className="text-lg font-[510] leading-[1.3] text-[#202020]">
              {form.emailLabel}
              <span className="text-brand">*</span>
            </span>
            <span className={fieldShellClassName}>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder={form.emailPlaceholder}
                className={inputClassName}
                suppressHydrationWarning
              />
            </span>
          </label>
          <label className="flex min-w-0 flex-1 flex-col gap-3">
            <span className="text-lg font-[510] leading-[1.3] text-[#202020]">
              {form.whatsappLabel}
            </span>
            <span className={fieldShellClassName}>
              <input
                type="tel"
                name="whatsapp"
                autoComplete="tel"
                placeholder={form.whatsappPlaceholder}
                className={inputClassName}
                suppressHydrationWarning
              />
            </span>
          </label>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:gap-4">
          <label className="flex min-w-0 flex-1 flex-col gap-3">
            <span className="text-lg font-[510] leading-[1.3] text-[#202020]">
              {form.budgetLabel}
            </span>
            <span className={cn(fieldShellClassName, "relative pr-12")}>
              <select
                name="budget"
                defaultValue={form.budgetOptions[0]?.value}
                className="h-full w-full appearance-none bg-transparent text-lg leading-[1.5] text-[#798090] outline-none"
                suppressHydrationWarning
              >
                {form.budgetOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <SelectChevron src={selectArrowSrc} />
            </span>
          </label>
          <label className="flex min-w-0 flex-1 flex-col gap-3">
            <span className="text-lg font-[510] leading-[1.3] text-[#202020]">
              {form.serviceLabel}
            </span>
            <span className={cn(fieldShellClassName, "relative pr-12")}>
              <select
                name="service"
                defaultValue={form.serviceOptions[0]?.value}
                className="h-full w-full appearance-none bg-transparent text-lg leading-[1.5] text-[#798090] outline-none"
                suppressHydrationWarning
              >
                {form.serviceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <SelectChevron src={selectArrowSrc} />
            </span>
          </label>
        </div>

        <label className="flex flex-col gap-3">
          <span className="text-lg font-[510] leading-[1.3] text-[#202020]">
            {form.projectDetailsLabel}
            <span className="text-brand">*</span>
          </span>
          <span className={cn(fieldShellClassName, "h-auto min-h-[140px] items-start py-4 sm:min-h-[160px]")}>
            <textarea
              name="projectDetails"
              required
              placeholder={form.projectDetailsPlaceholder}
              className={cn(inputClassName, "min-h-[108px] resize-none py-0")}
              suppressHydrationWarning
            />
          </span>
        </label>
      </div>

      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-2">
          {submitted ? (
            <p className="text-sm text-[#343e56]" role="status">
              Thanks — we&apos;ll be in touch soon.
            </p>
          ) : null}
          <SubmitSplitCta label={form.submitLabel} />
        </div>
        <div className="flex flex-col gap-1">
          <LinkTo
            href={`mailto:${form.supportEmail}`}
            className="text-base font-[510] leading-[1.35] text-[#222e48]"
          >
            {form.supportEmail}
          </LinkTo>
          <LinkTo
            href={form.scheduleMeetingHref}
            className="text-xl font-medium leading-[1.5] text-brand"
          >
            {form.scheduleMeetingLabel}
          </LinkTo>
        </div>
      </div>
    </form>
  );
}

function SubmitSplitCta({ label }: { label: string }) {
  const { arrowSrc, buttonBgSrc, labelClassName } = splitCtaPresets.black;

  return (
    <button
      type="submit"
      className="relative inline-grid h-[52px] grid-cols-[max-content_max-content] place-items-start leading-none drop-shadow-[0px_2px_3px_rgba(0,0,0,0.16)]"
    >
      <span className="relative col-1 row-1 h-[52px] w-[64.628px]">
        <span className="absolute inset-[-11.54%_-19.68%_-34.62%_-18.57%]">
          <Image
            src={arrowSrc}
            alt=""
            width={65}
            height={52}
            className="block size-full max-w-none"
          />
        </span>
      </span>
      <span className="relative col-1 row-1 ml-[51.32px] h-[52px] w-[178.678px]">
        <span className="absolute top-0 left-[2.68px] flex h-[52px] w-[176px] items-center justify-center">
          <span className="pointer-events-none absolute inset-[-11.54%_-6.82%_-34.62%_-5.36%]">
            <Image
              src={buttonBgSrc}
              alt=""
              width={176}
              height={52}
              className="block size-full max-w-none"
            />
          </span>
          <span
            className={cn(
              "font-outfit relative z-10 text-base leading-[1.35] font-medium whitespace-nowrap",
              labelClassName,
            )}
          >
            {label}
          </span>
        </span>
      </span>
    </button>
  );
}

function SelectChevron({ src }: { src: string }) {
  return (
    <span className="pointer-events-none absolute top-1/2 right-4 flex size-6 -translate-y-1/2 items-center justify-center">
      <Image src={src} alt="" width={15} height={9} />
    </span>
  );
}