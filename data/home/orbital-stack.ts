const glyphBase =
  "/images/pages/home/why-choose-us/tech-stack/glyphs";

export type OrbitalStackIconBox =
  | number
  | { readonly width: number; readonly height: number };

export type OrbitalStackItemConfig = {
  id: string;
  label: string;
  iconSrc: string;
  iconMedia: "svg" | "png";
};

/** Visible orbit order (slots 0–8), then optional queue items. */
export const orbitalStackItems: OrbitalStackItemConfig[] = [
  {
    id: "nodejs",
    label: "Node.js",
    iconSrc: `${glyphBase}/nodejs.svg`,
    iconMedia: "svg",
  },
  {
    id: "laravel",
    label: "Laravel",
    iconSrc: `${glyphBase}/laravel.svg`,
    iconMedia: "svg",
  },
  {
    id: "php",
    label: "PHP",
    iconSrc: `${glyphBase}/php.png`,
    iconMedia: "png",
  },
  {
    id: "wordpress",
    label: "WordPress",
    iconSrc: `${glyphBase}/wordpress.svg`,
    iconMedia: "svg",
  },
  {
    id: "react",
    label: "React",
    iconSrc: `${glyphBase}/react-glyph.png`,
    iconMedia: "png",
  },
  {
    id: "open-webui",
    label: "Open WebUI",
    iconSrc: `${glyphBase}/open-webui.svg`,
    iconMedia: "svg",
  },
  {
    id: "ollama",
    label: "Ollama",
    iconSrc: `${glyphBase}/ollama.png`,
    iconMedia: "png",
  },
  {
    id: "mautic",
    label: "Mautic",
    iconSrc: `${glyphBase}/mautic.svg`,
    iconMedia: "svg",
  },
  {
    id: "n8n",
    label: "n8n",
    iconSrc: `${glyphBase}/n8n.svg`,
    iconMedia: "svg",
  },
  {
    id: "uptime-kuma",
    label: "Uptime Kuma",
    iconSrc: `${glyphBase}/uptime-kuma.svg`,
    iconMedia: "svg",
  },
  {
    id: "phpmyadmin",
    label: "phpMyAdmin",
    iconSrc: `${glyphBase}/phpmyadmin.svg`,
    iconMedia: "svg",
  },
  {
    id: "docker",
    label: "Docker",
    iconSrc: `${glyphBase}/docker.svg`,
    iconMedia: "svg",
  },
  {
    id: "lovable",
    label: "Lovable",
    iconSrc: `${glyphBase}/lovable.svg`,
    iconMedia: "svg",
  },
];

export const orbitalStackBrandSrc = `${glyphBase}/brand-inforisen.png`;

/** Slot angles in degrees — 0 = 3 o'clock, positive = downward. */
export const ORBITAL_STACK_SLOT_ANGLES = [
  -104.9, -79.1, -56.2, -30.6, -0.2, 41.5, 65.9, 87.8, 114.4,
] as const;

export const ORBITAL_STACK_SLOT_CIRCLE = [
  31.6, 31.6, 35.6, 39.5, 58, 39.5, 35.6, 31.6, 31.6,
] as const;

export const ORBITAL_STACK_SLOT_ICON_BOX: readonly OrbitalStackIconBox[] = [
  16,
  16,
  18,
  18,
  { width: 31.4, height: 28 },
  18,
  18,
  16,
  18,
] as const;

export const ORBITAL_STACK_SLOT_RADIUS = [
  155.7, 155.7, 155.7, 155.7, 153.1, 155.7, 155.7, 155.7, 155.7,
] as const;

export const ORBITAL_STACK_GEOMETRY = {
  width: 352,
  height: 354,
  orbitCenterX: 93.7,
  orbitCenterY: 176.7,
  orbitRadiusDefault: 155.7,
  activeSlotIndex: 4,
  capsule: { left: 117.8, top: 142.1, width: 164, height: 69 },
  brandCenter: { x: 153.8, y: 176.1 },
  brandLogo: { width: 25.5, height: 23.6 },
  activeCenter: { x: 247, y: 175 },
  lavenderCenter: { x: 93.7, y: 176.7 },
  lavenderRadius: 155.7,
  glow: { left: 179, top: 121, width: 165, height: 69 },
} as const;

export const ORBITAL_STACK_TIMING = {
  pauseMs: 1600,
  transitionMs: 800,
  ease: [0.65, 0, 0.35, 1] as const,
};