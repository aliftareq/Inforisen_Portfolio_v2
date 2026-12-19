import { LegalContentSection } from "./legal-content-section";
import { LegalHeroSection } from "./legal-hero-section";
import { AiAvatarSection } from "@/components/shared/ai-avatar-section";
import { Navbar } from "@/components/shared/navbar";
import { floatingNavbarChromeClassName } from "@/lib/floating-navbar-chrome";
import type { LegalPageData } from "@/types/legal/page";

type LegalPageProps = {
  data: LegalPageData;
};

export function LegalPage({ data }: LegalPageProps) {
  return (
    <div className="grid flex-1 grid-cols-1">
      <div className="col-start-1 row-start-1 flex flex-col bg-white">
        <LegalHeroSection data={data.hero} assets={data.assets} />
        <LegalContentSection
          data={{
            tabId: data.tabId,
            search: data.search,
            sections: data.sections,
          }}
        />
        <AiAvatarSection />
      </div>
      <Navbar floating className={floatingNavbarChromeClassName} />
    </div>
  );
}
