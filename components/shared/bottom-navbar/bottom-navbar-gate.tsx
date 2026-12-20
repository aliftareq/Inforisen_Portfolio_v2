"use client";

import { usePathname } from "next/navigation";

import { BottomNavbar } from "@/components/shared/bottom-navbar";
import { isBottomNavHiddenRoute } from "@/data/shared/navbar";

export function BottomNavbarGate() {
  const pathname = usePathname();

  if (isBottomNavHiddenRoute(pathname)) {
    return null;
  }

  const isHome = pathname === "/";

  return (
    <BottomNavbar revealAfterHero={isHome} entranceMotion />
  );
}
