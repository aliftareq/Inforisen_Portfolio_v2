const base = "/images/pages/home/why-choose-us";
const icons = `${base}/ai-assistant`;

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
      variant: "primary" as const,
      skeletonWidths: null,
    },
    {
      id: "smart-guidance",
      title: "Smart Guidance",
      icon: "openlitespeed" as const,
      variant: "secondary" as const,
      skeletonWidths: [142, 97, 123],
    },
    {
      id: "assistance",
      title: "24/7 Assistance",
      icon: "docker" as const,
      variant: "secondary" as const,
      skeletonWidths: [113, 129, 100],
    },
    {
      id: "service-discovery",
      title: "Service Discovery",
      icon: "ubuntu" as const,
      variant: "secondary" as const,
      skeletonWidths: [126, 107, 136],
    },
    {
      id: "faster-support",
      title: "Faster Support",
      icon: "agentic" as const,
      variant: "secondary" as const,
      skeletonWidths: [119, 139, 94],
    },
  ],
} as const;