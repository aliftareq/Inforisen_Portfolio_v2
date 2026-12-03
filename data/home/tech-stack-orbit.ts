const chipBase =
  "/images/pages/home/why-choose-us/tech-stack/chips";

export type TechStackOrbitIcon = {
  id: string;
  label: string;
  /** Full chip PNG from Figma, or omit when using `glyphSrc` */
  chipSrc?: string;
  /** Icon-only asset for CSS chip shell */
  glyphSrc?: string;
  /** Slightly larger chip in the static Figma layout */
  featured?: boolean;
};

/** Order around the orbit — evenly spaced; rotation animates the loop. */
export const techStackOrbitIcons: TechStackOrbitIcon[] = [
  { id: "nodejs", label: "Node.js", chipSrc: `${chipBase}/nodejs.png` },
  { id: "laravel", label: "Laravel", chipSrc: `${chipBase}/laravel.png` },
  { id: "php", label: "PHP", chipSrc: `${chipBase}/php.png`, featured: true },
  {
    id: "wordpress",
    label: "WordPress",
    chipSrc: `${chipBase}/wordpress.png`,
    featured: true,
  },
  {
    id: "open-webui",
    label: "Open WebUI",
    chipSrc: `${chipBase}/open-webui.png`,
    featured: true,
  },
  {
    id: "ollama",
    label: "Ollama",
    chipSrc: `${chipBase}/ollama.png`,
    featured: true,
  },
  { id: "mautic", label: "Mautic", chipSrc: `${chipBase}/mautic.png` },
  { id: "n8n", label: "n8n", chipSrc: `${chipBase}/n8n.png` },
  {
    id: "uptime-kuma",
    label: "Uptime Kuma",
    glyphSrc: `${chipBase}/uptime-kuma.svg`,
  },
  {
    id: "phpmyadmin",
    label: "phpMyAdmin",
    glyphSrc: `${chipBase}/phpmyadmin.svg`,
  },
  { id: "docker", label: "Docker", glyphSrc: `${chipBase}/docker.svg` },
  { id: "lovable", label: "Lovable", chipSrc: `${chipBase}/lovable.png` },
];

/** Degrees on the orbit ring where icons scale up (beside the React hub). */
export const TECH_STACK_ORBIT_ACTIVE_ANGLE = 12;

/** One full loop duration (ms). */
export const TECH_STACK_ORBIT_DURATION_MS = 56_000;

export const techStackOrbitHubSrc =
  "/images/pages/home/why-choose-us/tech-stack/hub.png";