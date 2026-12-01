import { BrandSection } from "@/components/pages/homepage/brand-section";
import { HeroSection } from "@/components/pages/homepage/hero-section";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <HeroSection />
      <BrandSection />
    </div>
  );
}