"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type ProjectsScrollHintMouseProps = {
  src: string;
};

export function ProjectsScrollHintMouse({ src }: ProjectsScrollHintMouseProps) {
  const reduceMotion = useReducedMotion();

  const image = (
    <Image
      src={src}
      alt=""
      width={32}
      height={32}
      className="block size-full max-w-none"
    />
  );

  if (reduceMotion) {
    return <div className="relative size-8">{image}</div>;
  }

  return (
    <motion.div
      className="relative size-8 will-change-transform"
      animate={{ y: [0, -7, 0] }}
      transition={{
        duration: 1.15,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
        repeatType: "loop",
      }}
    >
      {image}
    </motion.div>
  );
}