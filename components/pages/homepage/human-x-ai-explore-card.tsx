import Image from "next/image";

import { humanXAiData } from "@/data/home/human-x-ai";

import "@/styles/human-x-ai-section.css";

type HumanXAiExploreCardProps = {
  className?: string;
};

export function HumanXAiExploreCard({ className }: HumanXAiExploreCardProps) {
  const { explore, assets } = humanXAiData;

  return (
    <div
      role="group"
      aria-label={explore.title}
      className={["human-x-ai-explore-card", className].filter(Boolean).join(" ")}
    >
      <div className="human-x-ai-explore-card__gradient" aria-hidden>
        <Image
          src={assets.exploreGradient}
          alt=""
          width={1769}
          height={1179}
          unoptimized
          className="human-x-ai-explore-card__gradient-img"
          aria-hidden
        />
      </div>

      <div className="human-x-ai-explore-card__content">
        <div className="human-x-ai-explore-card__copy">
          <h3 className="human-x-ai-explore-card__title">{explore.title}</h3>
          <p className="human-x-ai-explore-card__body">{explore.body}</p>
        </div>

        <div className="human-x-ai-explore-card__pills" aria-hidden>
          {explore.pills.map((pill) => (
            <div key={pill.id} className="human-x-ai-explore-card__pill">
              <span className="human-x-ai-explore-card__pill-icon">
                <Image
                  src={pill.iconSrc}
                  alt=""
                  width={114}
                  height={114}
                  unoptimized
                  className="human-x-ai-explore-card__pill-icon-img"
                  aria-hidden
                />
              </span>
              <span className="human-x-ai-explore-card__pill-label">
                {pill.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}