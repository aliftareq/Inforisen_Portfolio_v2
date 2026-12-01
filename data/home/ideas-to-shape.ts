import type { IdeasToShapeData } from "@/types/home/ideas-to-shape";

const assetBase = "/images/pages/home/ideas-to-shape";

export const ideasToShapeData: IdeasToShapeData = {
  title: {
    lead: "Where Ideas,",
    accent: "Take Shape",
  },
  portfolioCardCount: 8,
  assets: {
    heroEllipse: `${assetBase}/hero-ellipse.svg`,
    heroPhonePreview: `${assetBase}/hero-phone-preview.png`,
    portfolioCard: `${assetBase}/portfolio-card.png`,
  },
};