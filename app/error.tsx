"use client";

import { useEffect } from "react";

import { LinkTo } from "@/components/shared/link-to";
import { SplitCtaButton } from "@/components/shared/split-cta-button";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-6 bg-[#f4f6fa] px-6 py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-wider text-[#5c6578]">
        Something went wrong
      </p>
      <h1 className="max-w-lg text-3xl font-medium text-[#1a1f2c] md:text-4xl">
        We hit an unexpected error.
      </h1>
      <p className="max-w-md text-lg text-[#5c6578]">
        Please try again. If the problem continues, reach out and we&apos;ll
        help.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <button
          type="button"
          onClick={reset}
          className="rounded-full border border-[#d0d5df] bg-white px-6 py-3 text-base font-medium text-[#1a1f2c] hover:border-brand hover:text-brand"
        >
          Try again
        </button>
        <SplitCtaButton href="/contact" label="Contact us" />
        <LinkTo href="/" className="text-base text-[#5c6578] hover:text-brand">
          Home
        </LinkTo>
      </div>
    </section>
  );
}