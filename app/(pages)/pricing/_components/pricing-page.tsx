import { LinkTo } from "@/components/shared/link-to";
import { Navbar } from "@/components/shared/navbar";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { floatingNavbarChromeClassName } from "@/lib/floating-navbar-chrome";

const pricingPageData = {
  headline: {
    lineOne: "Flexible pricing for",
    accent: "your project.",
  },
  description:
    "Every engagement is scoped to your goals. We share transparent estimates, milestone-based delivery, and the option to pause or adjust as your needs evolve.",
  plans: [
    {
      name: "Project-based",
      summary: "Fixed scope for a defined product or feature set.",
      highlights: [
        "Discovery and roadmap alignment",
        "Design and development sprints",
        "Launch support and handoff",
      ],
    },
    {
      name: "Dedicated team",
      summary: "Ongoing capacity for SaaS and platform work.",
      highlights: [
        "Embedded designers and engineers",
        "Flexible monthly allocation",
        "Priority support channel",
      ],
    },
    {
      name: "Advisory",
      summary: "Architecture, UX, or AI strategy without full build.",
      highlights: [
        "Technical and product audits",
        "Workshops and prototyping",
        "Implementation guidance",
      ],
    },
  ],
  cta: { label: "Discuss your budget", href: "/contact" },
} as const;

export function PricingPage() {
  const { headline, description, plans, cta } = pricingPageData;

  return (
    <div className="grid flex-1 grid-cols-1">
      <div className="col-start-1 row-start-1 flex flex-col bg-white">
        <section className="bg-[#f4f6fa] pb-20 pt-28 md:pt-32">
          <div className="mx-auto max-w-[1200px] px-6 text-center">
            <h1 className="text-4xl font-medium tracking-tight text-[#1a1f2c] md:text-5xl">
              {headline.lineOne}{" "}
              <span className="font-[family-name:var(--font-playball)] text-brand">
                {headline.accent}
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-[#5c6578]">
              {description}
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1200px] px-6 py-16">
          <ul className="grid gap-8 md:grid-cols-3">
            {plans.map((plan) => (
              <li
                key={plan.name}
                className="flex flex-col rounded-2xl border border-[#e8ecf2] bg-white p-8 shadow-sm"
              >
                <h2 className="text-xl font-medium text-[#1a1f2c]">
                  {plan.name}
                </h2>
                <p className="mt-3 text-[#5c6578]">{plan.summary}</p>
                <ul className="mt-6 flex flex-1 flex-col gap-2 text-sm text-[#3d4659]">
                  {plan.highlights.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-brand" aria-hidden>
                        •
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-col items-center gap-4">
            <SplitCtaButton href={cta.href} label={cta.label} />
            <LinkTo
              href="/services"
              className="text-sm text-[#5c6578] underline-offset-4 hover:text-brand hover:underline"
            >
              Explore our services
            </LinkTo>
          </div>
        </section>
      </div>
      <Navbar floating className={floatingNavbarChromeClassName} />
    </div>
  );
}