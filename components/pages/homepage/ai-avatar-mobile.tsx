"use client";

import Image from "next/image";
import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { useRef } from "react";

import { aiAvatarData } from "@/data/home/ai-avatar";

export function AiAvatarMobile() {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, margin: "-8% 0px" });
  const { labels, assets } = aiAvatarData;

  return (
    <div ref={rootRef} className="info_container ai-avatar__mobile">
      <motion.div
        className="relative w-full max-w-[458px]"
        initial={reduceMotion ? false : { opacity: 0, y: 60 }}
        animate={
          reduceMotion || inView
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 60 }
        }
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={assets.avatar}
          alt=""
          width={458}
          height={687}
          className="h-auto w-full"
          sizes="(max-width: 768px) 100vw, 458px"
        />
        <div
          className="pointer-events-none absolute inset-x-[-10%] bottom-0 h-[40%]"
          aria-hidden
        >
          <Image
            src={assets.glowEllipse}
            alt=""
            width={2120}
            height={533}
            className="size-full object-cover object-bottom"
          />
        </div>
      </motion.div>
      <ul className="flex w-full max-w-md flex-wrap justify-center gap-3">
        {labels.map((label, index) => (
          <motion.li
            key={label.id}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={
              reduceMotion || inView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16 }
            }
            transition={{
              duration: 0.45,
              delay: reduceMotion ? 0 : 0.08 + index * 0.055,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="ai-avatar__mobile-pill">{label.text}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}