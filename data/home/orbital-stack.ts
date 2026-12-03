const chipBase =
  "/images/pages/home/why-choose-us/tech-stack/chips";

export type OrbitalStackItemConfig = {
  id: string;
  label: string;
  iconSrc: string;
  /** SVG glyphs vs full chip PNG */
  iconType?: "png" | "svg";
};

/** Clockwise top → bottom on the arc (slot 0 … 8). Add or remove entries here. */
export const orbitalStackItems: OrbitalStackItemConfig[] = [
  {
    id: "nodejs",
    label: "Node.js",
    iconSrc: `${chipBase}/nodejs.png`,
    iconType: "png",
  },
  {
    id: "laravel",
    label: "Laravel",
    iconSrc: `${chipBase}/laravel.png`,
    iconType: "png",
  },
  { id: "php", label: "PHP", iconSrc: `${chipBase}/php.png`, iconType: "png" },
  {
    id: "wordpress",
    label: "WordPress",
    iconSrc: `${chipBase}/wordpress.png`,
    iconType: "png",
  },
  {
    id: "react",
    label: "React",
    iconSrc: "/images/pages/home/why-choose-us/tech-stack/react-glyph.png",
    iconType: "png",
  },
  {
    id: "open-webui",
    label: "Open WebUI",
    iconSrc: `${chipBase}/open-webui.png`,
    iconType: "png",
  },
  {
    id: "ollama",
    label: "Ollama",
    iconSrc: `${chipBase}/ollama.png`,
    iconType: "png",
  },
  {
    id: "mautic",
    label: "Mautic",
    iconSrc: `${chipBase}/mautic.png`,
    iconType: "png",
  },
  { id: "n8n", label: "n8n", iconSrc: `${chipBase}/n8n.png`, iconType: "png" },
];

export const orbitalStackBrandSrc = "/images/shared/logo-mark.png";

/** Slot angles in degrees — 0 = 3 o'clock, positive = downward. */
export const ORBITAL_STACK_SLOT_ANGLES = [
  -106, -80, -57, -31, 0, 42, 67, 89, 115,
] as const;

export const ORBITAL_STACK_GEOMETRY = {
  width: 352,
  height: 354,
  orbitCenterX: 96,
  orbitCenterY: 176,
  orbitRadius: 154,
  activeSlotIndex: 4,
  capsule: { left: 118, top: 142, width: 163, height: 69 },
  brandCenter: { x: 153, y: 175 },
  activeCenter: { x: 247, y: 175 },
  lavenderCenter: { x: 96, y: 176 },
  lavenderRadius: 154,
} as const;

export const ORBITAL_STACK_TIMING = {
  pauseMs: 1600,
  transitionMs: 800,
  ease: [0.65, 0, 0.35, 1] as const,
};