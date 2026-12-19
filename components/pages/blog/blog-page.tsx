import { BlogHeroSection } from "@/components/pages/blog/blog-hero-section";
import { BlogListingSection } from "@/components/pages/blog/blog-listing-section";
import { AiAvatarSection } from "@/components/shared/ai-avatar-section";
import { Navbar } from "@/components/shared/navbar";
import { floatingNavbarChromeClassName } from "@/lib/floating-navbar-chrome";

export function BlogPage() {
  return (
    <div className="grid flex-1 grid-cols-1">
      <div className="col-start-1 row-start-1 flex flex-col bg-white">
        <BlogHeroSection />
        <BlogListingSection />
        <AiAvatarSection />
      </div>
      <Navbar floating className={floatingNavbarChromeClassName} />
    </div>
  );
}