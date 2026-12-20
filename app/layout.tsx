import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Inter, Outfit, Playball, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BottomNavbarGate } from "@/components/shared/bottom-navbar/bottom-navbar-gate";
import { Footer } from "@/components/shared/footer";
import { cn } from "@/lib/utils";
import { ScrollAnimationProvider } from "@/providers/scroll-animation-provider";
// Figma uses SF Pro (Regular 400 / Medium 510) as the main font and Inter
// (Regular 400 / Medium 500) in a few text styles. SF Pro is not available on
// Google Fonts, so it is resolved from the system font stack in globals.css
// (see --font-sans) and Inter is the loaded fallback for non-Apple devices.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Script accent font used for highlighted words in headings (blue, 58px).
const playball = Playball({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-playball",
  display: "swap",
});

// Used for white centered 28px/600 text (e.g. text on dark/colored blocks).
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

// Split CTA labels (Figma Outfit Medium 500).
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-outfit-google",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Inforisen",
  description: "Inforisen UG — software company portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        GeistSans.variable,
        inter.variable,
        playball.variable,
        plusJakarta.variable,
        outfit.variable,
        "font-sans",
      )}
    >
      {/* suppressHydrationWarning: extensions may inject attrs (e.g. cz-shortcut-listen) before hydration */}
      <body suppressHydrationWarning className="flex min-h-full flex-col">
        <ScrollAnimationProvider>
          <div className="flex min-h-full flex-1 flex-col pb-[var(--bottom-nav-space)]">
            <main className="flex flex-1 flex-col">{children}</main>
            <Footer />
          </div>
          <BottomNavbarGate />
        </ScrollAnimationProvider>
      </body>
    </html>
  );
}
