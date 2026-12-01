import type { AiAvatarData } from "@/types/home/ai-avatar";

const assetBase = "/images/pages/home/ai-avatar";

/** Pill positions derived from Figma frames 26086:33190–33202 (1920×1070 group). */
export const aiAvatarData: AiAvatarData = {
  labels: [
    { id: "chatbot", text: "AI Chatbot", leftPercent: 46.87, topPercent: 9.55, rotateDeg: -0.87 },
    {
      id: "assistant-right",
      text: "AI Assistant",
      leftPercent: 62.84,
      topPercent: 20.17,
      rotateDeg: -0.87,
    },
    {
      id: "voice-left",
      text: "AI Voice Assistant",
      leftPercent: 29.77,
      topPercent: 20.48,
      rotateDeg: -0.87,
    },
    {
      id: "integration",
      text: "AI Integration",
      leftPercent: 24.79,
      topPercent: 32.29,
      rotateDeg: -0.87,
    },
    {
      id: "automation",
      text: "AI Automation",
      leftPercent: 68.2,
      topPercent: 32.3,
      rotateDeg: -0.87,
    },
    {
      id: "voice-lower",
      text: "AI Voice Assistant",
      leftPercent: 18.9,
      topPercent: 44.6,
    },
    {
      id: "support",
      text: "AI Customer Support",
      leftPercent: 70.49,
      topPercent: 44.73,
      rotateDeg: -0.87,
    },
  ],
  assets: {
    composition: `${assetBase}/section-composition.png`,
    avatar: `${assetBase}/avatar.png`,
    glowEllipse: `${assetBase}/glow-ellipse.svg`,
  },
};