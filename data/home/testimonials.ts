import type { TestimonialsData } from "@/types/home/testimonials";

const assetBase = "/images/pages/home/testimonials";

const sharedQuote =
  "Inforisen turned our vision into a scalable, user-friendly solution. Their expertise, creativity, and commitment to quality truly impressed us";

export const testimonialsData: TestimonialsData = {
  header: {
    index: "008",
    title: "Testimonial",
    tag: "#Technology & AI",
  },
  headline: {
    lineOne: "Real Stories From",
    lineTwoPrefix: "Our ",
    accent: "Clients",
  },
  items: [
    {
      id: "foxmerit-1",
      name: "Seam RaHman",
      role: "CEO AT Foxmerit, Canada",
      quote: sharedQuote,
      date: "08 March 2026",
      rating: 5,
      videoCoverSrc: `${assetBase}/video-cover.png`,
      avatarSrc: `${assetBase}/avatar.png`,
    },
    {
      id: "foxmerit-2",
      name: "Seam RaHman",
      role: "CEO AT Foxmerit, Canada",
      quote: sharedQuote,
      date: "08 March 2026",
      rating: 5,
      videoCoverSrc: `${assetBase}/video-cover.png`,
      avatarSrc: `${assetBase}/avatar.png`,
    },
    {
      id: "foxmerit-3",
      name: "Seam RaHman",
      role: "CEO AT Foxmerit, Canada",
      quote: sharedQuote,
      date: "08 March 2026",
      rating: 5,
      videoCoverSrc: `${assetBase}/video-cover.png`,
      avatarSrc: `${assetBase}/avatar.png`,
    },
    {
      id: "foxmerit-4",
      name: "Seam RaHman",
      role: "CEO AT Foxmerit, Canada",
      quote: sharedQuote,
      date: "08 March 2026",
      rating: 5,
      videoCoverSrc: `${assetBase}/video-cover.png`,
      avatarSrc: `${assetBase}/avatar.png`,
    },
  ],
  assets: {
    sectionLine: `${assetBase}/section-line.svg`,
    navPrev: `${assetBase}/nav-prev.svg`,
    navNext: `${assetBase}/nav-next.svg`,
    star: `${assetBase}/star.svg`,
    playButton: `${assetBase}/play-button.svg`,
  },
};