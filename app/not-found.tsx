import { LinkTo } from "@/components/shared/link-to";
import { SplitCtaButton } from "@/components/shared/split-cta-button";

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-6 bg-[#f4f6fa] px-6 py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-wider text-[#5c6578]">
        404
      </p>
      <h1 className="max-w-lg text-3xl font-medium text-[#1a1f2c] md:text-4xl">
        This page could not be found.
      </h1>
      <p className="max-w-md text-lg text-[#5c6578]">
        The link may be outdated or the page may have moved. Head back home or
        contact us if you need help.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <SplitCtaButton href="/" label="Back to home" />
        <LinkTo
          href="/contact"
          className="text-base text-brand underline-offset-4 hover:underline"
        >
          Contact support
        </LinkTo>
      </div>
    </section>
  );
}