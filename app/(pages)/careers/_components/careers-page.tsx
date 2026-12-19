import { CareersPageRevealLayout } from "./careers-page-reveal-layout";
import { Navbar } from "@/components/shared/navbar";
import { careersPageData } from "@/data/careers/page";
import { floatingNavbarChromeClassName } from "@/lib/floating-navbar-chrome";
import "@/styles/careers-page.css";

export function CareersPage() {
  const { hero, highlights, openings, benefits, gallery } = careersPageData;

  return (
    <div className="careers-page grid flex-1 grid-cols-1">
      <div className="col-start-1 row-start-1 flex flex-col overflow-x-clip bg-white max-lg:overflow-x-visible">
        <CareersPageRevealLayout
          hero={hero}
          highlights={highlights}
          openings={openings}
          benefits={benefits}
          gallery={gallery}
        />
      </div>
      <Navbar floating className={floatingNavbarChromeClassName} />
    </div>
  );
}