import { AboutHeroTeamCarousel } from "@/components/pages/about/about-hero-team-carousel";
import type { CareersPageData } from "@/types/careers/page";

type CareersGallerySectionProps = {
  gallery: CareersPageData["gallery"];
};

export function CareersGallerySection({ gallery }: CareersGallerySectionProps) {
  return (
    <section
      className="careers-gallery careers-section-pad w-full overflow-x-clip"
      aria-label="Team gallery"
    >
      <AboutHeroTeamCarousel
        wideSrc={gallery.wideSrc}
        narrowSrc={gallery.narrowSrc}
        className="relative z-0"
      />
    </section>
  );
}