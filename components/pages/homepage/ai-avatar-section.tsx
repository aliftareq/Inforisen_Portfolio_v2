"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "motion/react";

import { AiAvatarDesktopStage } from "@/components/pages/homepage/ai-avatar-desktop-stage";
import { AiAvatarMobile } from "@/components/pages/homepage/ai-avatar-mobile";
import { aiAvatarData } from "@/data/home/ai-avatar";
import { AI_AVATAR_TRACK_SVH } from "@/lib/home/ai-avatar-scroll";
import { cn } from "@/lib/utils";

import "@/styles/ai-avatar-section.css";

type AiAvatarSectionProps = {
  className?: string;
};

export function AiAvatarSection({ className }: AiAvatarSectionProps) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { labels } = aiAvatarData;
  const [shortViewport, setShortViewport] = useState(false);
  const [desktopMq, setDesktopMq] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => setDesktopMq(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  useEffect(() => {
    const check = () => setShortViewport(window.innerHeight < 560);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const staticFinal = Boolean(reduceMotion || shortViewport);
  const useStaticDesktop = staticFinal || !desktopMq;

  return (
    <section
      ref={sectionRef}
      id="ai-avatar"
      className={cn(
        "ai-avatar",
        useStaticDesktop && desktopMq && "ai-avatar--static",
        className,
      )}
      style={
        !useStaticDesktop && desktopMq
          ? ({
              ["--ai-avatar-track-svh" as string]: String(AI_AVATAR_TRACK_SVH),
            } as CSSProperties)
          : undefined
      }
      aria-label="AI Avatar"
    >
      <div className="ai-avatar__desktop">
        <AiAvatarDesktopStage
          sectionRef={sectionRef}
          staticFinal={useStaticDesktop}
        />
      </div>

      <AiAvatarMobile />

      <p className="sr-only">
        AI capabilities highlighted:{" "}
        {labels.map((label) => label.text).join(", ")}.
      </p>
    </section>
  );
}