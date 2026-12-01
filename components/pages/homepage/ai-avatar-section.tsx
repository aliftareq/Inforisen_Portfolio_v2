import Image from "next/image";

import { aiAvatarData } from "@/data/home/ai-avatar";
import { cn } from "@/lib/utils";

const pillClassName =
  "rounded-full bg-[rgba(243,243,243,0.65)] px-[26px] py-2 text-lg leading-[1.3] font-[510] whitespace-nowrap text-[#151516] shadow-[0px_0.9px_1px_0px_rgba(101,76,255,0.04)] backdrop-blur-[30px]";

type AiAvatarSectionProps = {
  className?: string;
};

export function AiAvatarSection({ className }: AiAvatarSectionProps) {
  const { labels, assets } = aiAvatarData;

  return (
    <section
      id="ai-avatar"
      className={cn(
        "relative w-full overflow-hidden bg-white pt-[100px]",
        className
      )}
      aria-label="AI Avatar"
    >
      {/* Desktop: Figma composition (connectors + pills + avatar) */}
      <div className="relative mx-auto hidden w-full max-w-[1920px] lg:block">
        <Image
          src={assets.composition}
          alt="AI avatar with capability labels: chatbot, assistant, voice, integration, automation, and customer support"
          width={1920}
          height={1070}
          className="h-auto w-full"
          sizes="100vw"
          priority={false}
        />
      </div>

      {/* Mobile / narrow: stacked avatar + pills */}
      <div className="info_container flex flex-col items-center gap-8 pb-16 lg:hidden">
        <div className="relative w-full max-w-[458px]">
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
              width={1920}
              height={333}
              className="size-full object-cover object-bottom"
            />
          </div>
        </div>
        <ul className="flex w-full max-w-md flex-wrap justify-center gap-3">
          {labels.map((label) => (
            <li key={label.id}>
              <span className={pillClassName}>{label.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="sr-only">
        AI capabilities highlighted:{" "}
        {labels.map((label) => label.text).join(", ")}.
      </p>
    </section>
  );
}