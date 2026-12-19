import Image from "next/image";

import { cn } from "@/lib/utils";

type CareersMegaphoneProps = {
  src: string;
  className?: string;
};

export function CareersMegaphone({ src, className }: CareersMegaphoneProps) {
  return (
    <div className={cn("careers-megaphone", className)} aria-hidden>
      <div className="careers-megaphone__rig">
        <Image
          src={src}
          alt=""
          fill
          className="careers-megaphone__img careers-megaphone__base"
          sizes="17.25rem"
        />

        <div className="careers-megaphone__emit">
          <span className="careers-megaphone__arc careers-megaphone__arc--1" />
          <span className="careers-megaphone__arc careers-megaphone__arc--2" />
          <span className="careers-megaphone__arc careers-megaphone__arc--3" />
        </div>
      </div>
    </div>
  );
}