"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const LOOP_HANDOFF_S = 0.45;
const CROSSFADE_MS = 500;

type ContactSectionBackgroundVideoProps = {
  src: string;
  className?: string;
};

function playVideo(el: HTMLVideoElement) {
  el.muted = true;
  const attempt = () => {
    void el.play().catch(() => undefined);
  };
  if (el.readyState >= 2) {
    attempt();
    return;
  }
  const onReady = () => {
    el.removeEventListener("loadeddata", onReady);
    attempt();
  };
  el.addEventListener("loadeddata", onReady);
}

export function ContactSectionBackgroundVideo({
  src,
  className,
}: ContactSectionBackgroundVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  const crossfadingRef = useRef(false);
  const [frontIndex, setFrontIndex] = useState(0);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setInView(true);
      },
      { rootMargin: "320px 0px", threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const refs = [videoARef, videoBRef];
    const front = refs[frontIndex].current;
    if (!front) return;

    const backIndex = 1 - frontIndex;
    const back = refs[backIndex].current;

    playVideo(front);

    const onTimeUpdate = () => {
      if (crossfadingRef.current || !Number.isFinite(front.duration)) return;
      if (front.duration - front.currentTime > LOOP_HANDOFF_S) return;

      crossfadingRef.current = true;
      if (back) {
        back.currentTime = 0;
        playVideo(back);
      }
      setFrontIndex(backIndex);

      window.setTimeout(() => {
        front.pause();
        front.currentTime = 0;
        crossfadingRef.current = false;
      }, CROSSFADE_MS);
    };

    const onEnded = () => {
      if (crossfadingRef.current) return;
      front.currentTime = 0;
      playVideo(front);
    };

    front.addEventListener("timeupdate", onTimeUpdate);
    front.addEventListener("ended", onEnded);

    return () => {
      front.removeEventListener("timeupdate", onTimeUpdate);
      front.removeEventListener("ended", onEnded);
    };
  }, [frontIndex, inView, src]);

  const preload = inView ? "metadata" : "none";

  return (
    <div ref={containerRef} className={cn("absolute inset-0", className)}>
      <video
        ref={videoARef}
        autoPlay={inView}
        muted
        playsInline
        preload={preload}
        className={cn(
          "absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ease-in-out",
          frontIndex === 0 ? "z-[2] opacity-100" : "z-[1] opacity-0",
        )}
      >
        {inView ? <source src={src} type="video/mp4" /> : null}
      </video>
      <video
        ref={videoBRef}
        muted
        playsInline
        preload="none"
        className={cn(
          "absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ease-in-out",
          frontIndex === 1 ? "z-[2] opacity-100" : "z-[1] opacity-0",
        )}
      >
        {inView ? <source src={src} type="video/mp4" /> : null}
      </video>
    </div>
  );
}