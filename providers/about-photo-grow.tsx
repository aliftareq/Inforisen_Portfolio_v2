"use client";

import { createContext, useContext, type ReactNode } from "react";

import {
  useAboutPhotoGrowMotion,
  type AboutPhotoGrowValue,
} from "@/hooks/use-about-photo-grow";

export type { AboutPhotoGrowValue };

const AboutPhotoGrowContext = createContext<AboutPhotoGrowValue | null>(null);

export function AboutPhotoGrowProvider({ children }: { children: ReactNode }) {
  const value = useAboutPhotoGrowMotion();
  return (
    <AboutPhotoGrowContext.Provider value={value}>
      {children}
    </AboutPhotoGrowContext.Provider>
  );
}

export function useAboutPhotoGrow() {
  const ctx = useContext(AboutPhotoGrowContext);
  if (ctx) return ctx;
  return useAboutPhotoGrowMotion();
}