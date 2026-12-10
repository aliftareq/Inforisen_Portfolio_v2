import { contactPageData } from "@/data/contact/page";

export function ContactMapSection() {
  const { map } = contactPageData;

  return (
    <section
      className="w-full bg-[#F7F7F7] py-10 sm:py-12 lg:py-16"
      aria-label="Global presence map"
    >
      <div className="info_container">
        <img
          src={map.imageSrc}
          alt=""
          width={1378}
          height={707}
          className="block h-auto w-full max-w-none"
          loading="lazy"
          decoding="async"
        />
        <p className="sr-only">
          {map.legend.companiesLabel}, {map.legend.employeesLabel}
        </p>
      </div>
    </section>
  );
}