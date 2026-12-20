"use client";

import { useContactFormSubmit } from "@/hooks/use-contact-form-submit";

import { LinkTo } from "@/components/shared/link-to";
import { SplitCtaSubmitButton } from "@/components/shared/split-cta-button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ContactPageData } from "@/types/contact/page";
import { cn } from "@/lib/utils";

const fieldShellClassName =
  "flex h-14 w-full items-center rounded-xl border border-[#dfe0e4] bg-white px-4 text-lg text-[#202020] outline-none sm:h-[66px]";

const selectTriggerClassName = cn(
  fieldShellClassName,
  "w-full justify-between gap-2 rounded-xl border-[#dfe0e4] bg-white px-4 text-lg font-normal text-[#202020] shadow-none",
  "data-[size=default]:h-14 sm:data-[size=default]:h-[66px]",
  "focus-visible:border-brand focus-visible:ring-[3px] focus-visible:ring-brand/15",
  "data-placeholder:text-[#798090]",
  "[&_svg]:size-5 [&_svg]:text-[#4f586d]",
);

const selectContentClassName =
  "rounded-xl border border-[#dfe0e4] bg-white text-[#202020] shadow-[0px_8px_24px_rgba(0,0,0,0.08)] ring-0";

const selectItemClassName =
  "rounded-lg py-2.5 pl-3 pr-8 text-base text-[#202020] focus:bg-[#f5f6f7] focus:text-[#202020] data-highlighted:bg-[#ebf5ff] data-highlighted:text-[#202020]";

const inputClassName =
  "h-full w-full bg-transparent text-lg leading-[1.5] text-[#202020] placeholder:text-[#798090] outline-none";

type ContactInquiryFormProps = {
  form: ContactPageData["form"];
  className?: string;
};

type SelectOption = { value: string; label: string };

function ContactFormSelect({
  name,
  label,
  options,
  defaultValue,
}: {
  name: string;
  label: string;
  options: SelectOption[];
  defaultValue: string;
}) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-3">
      <span className="text-lg font-headline leading-[1.3] text-[#202020]">
        {label}
      </span>
      <Select name={name} defaultValue={defaultValue}>
        <SelectTrigger className={selectTriggerClassName}>
          <SelectValue placeholder={options[0]?.label} />
        </SelectTrigger>
        <SelectContent className={selectContentClassName} sideOffset={6}>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className={selectItemClassName}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </label>
  );
}

export function ContactInquiryForm({
  form,
  className,
}: ContactInquiryFormProps) {
  const { submitted, submitting, error, fieldErrors, onSubmit } =
    useContactFormSubmit("contact-page");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    const ok = await onSubmit(event);
    if (ok) {
      window.dispatchEvent(new CustomEvent("robot:love"));
    }
  }

  return (
    <form
      className={cn("flex w-full flex-col gap-6 sm:gap-8", className)}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="flex flex-col gap-4">
        <label className="flex flex-col gap-3">
          <span className="text-lg font-headline leading-[1.3] text-[#202020]">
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
            <span className="text-lg font-headline leading-[1.3] text-[#202020]">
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
                aria-invalid={Boolean(fieldErrors.email)}
                className={inputClassName}
                suppressHydrationWarning
              />
              {fieldErrors.email ? (
                <span className="text-sm text-brand">{fieldErrors.email}</span>
              ) : null}
            </span>
          </label>
          <label className="flex min-w-0 flex-1 flex-col gap-3">
            <span className="text-lg font-headline leading-[1.3] text-[#202020]">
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
          <ContactFormSelect
            name="budget"
            label={form.budgetLabel}
            options={form.budgetOptions}
            defaultValue={form.budgetOptions[0]?.value ?? ""}
          />
          <ContactFormSelect
            name="service"
            label={form.serviceLabel}
            options={form.serviceOptions}
            defaultValue={form.serviceOptions[0]?.value ?? ""}
          />
        </div>

        <label className="flex flex-col gap-3">
          <span className="text-lg font-headline leading-[1.3] text-[#202020]">
            {form.projectDetailsLabel}
            <span className="text-brand">*</span>
          </span>
          <span className={cn(fieldShellClassName, "h-auto min-h-[140px] items-start py-4 sm:min-h-[160px]")}>
            <textarea
              name="projectDetails"
              required
              placeholder={form.projectDetailsPlaceholder}
              aria-invalid={Boolean(fieldErrors.projectDetails)}
              className={cn(inputClassName, "min-h-[108px] resize-none py-0")}
              suppressHydrationWarning
            />
            {fieldErrors.projectDetails ? (
              <span className="text-sm text-brand">
                {fieldErrors.projectDetails}
              </span>
            ) : null}
          </span>
        </label>
      </div>

      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-2">
          {error ? (
            <p className="text-sm text-brand" role="alert">
              {error}
            </p>
          ) : null}
          {submitted ? (
            <p className="text-sm text-[#343e56]" role="status">
              Thanks — we&apos;ll be in touch soon.
            </p>
          ) : null}
          <SplitCtaSubmitButton
            label={submitting ? "Sending…" : form.submitLabel}
          />
        </div>
        <div className="flex flex-col gap-1">
          <LinkTo
            href={`mailto:${form.supportEmail}`}
            className="text-base font-headline leading-[1.35] text-[#222e48]"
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