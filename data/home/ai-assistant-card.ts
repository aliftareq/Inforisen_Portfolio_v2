const base = "/images/pages/home/why-choose-us";
const icons = `${base}/ai-assistant`;

export const AI_ASSISTANT_LIST_SLOT_TOPS_CQW = [
  22.69, 38.1, 53.22, 68.34, 83.45,
] as const;

export const AI_ASSISTANT_LIST_TIMING = {
  stepMs: 600,
  cycleMs: 2200,
  ease: [0.65, 0, 0.35, 1] as [number, number, number, number],
  exitTopCqw: 15,
  enterTopCqw: 98,
} as const;

export const aiAssistantCardData = {
  assets: {
    robotGif: `${base}/card-ai-assistant.gif`,
    robotStill: `${base}/card-ai-assistant-still.png`,
    star: `${icons}/star.svg`,
    iconNginx: `${icons}/icon-nginx.svg`,
    iconOpenLiteSpeed: `${icons}/icon-openlitespeed.png`,
    iconDocker: `${icons}/icon-docker.svg`,
    iconUbuntu: `${icons}/icon-ubuntu.svg`,
    iconAgentic: `${icons}/icon-agentic.svg`,
  },
  features: [
    {
      id: "instant-answer",
      title: "Instant Answer",
      subtitle: "Fast web server and proxy.",
      icon: "nginx" as const,
      skeletonWidths: [142, 97, 123],
    },
    {
      id: "smart-guidance",
      title: "Smart Guidance",
      subtitle: "Fast, with built-in LSCache.",
      icon: "openlitespeed" as const,
      skeletonWidths: [142, 97, 123],
    },
    {
      id: "assistance",
      title: "24/7 Assistance",
      subtitle: "Any container, behind NGINX.",
      icon: "docker" as const,
      skeletonWidths: [113, 129, 100],
    },
    {
      id: "service-discovery",
      title: "Service Discovery",
      subtitle: "A clean server, your way.",
      icon: "ubuntu" as const,
      skeletonWidths: [126, 107, 136],
    },
    {
      id: "faster-support",
      title: "Faster Support",
      subtitle: "Hermes, Paperclip and more.",
      icon: "agentic" as const,
      skeletonWidths: [119, 139, 94],
    },
  ],
} as const;