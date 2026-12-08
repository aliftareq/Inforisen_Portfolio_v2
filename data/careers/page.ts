import type { CareersPageData } from "@/types/careers/page";

const careersBase = "/images/pages/careers";
const aboutHeroBase = "/images/pages/about/hero";
export const careersPageData: CareersPageData = {
  hero: {
    breadcrumb: { homeHref: "/", currentLabel: "Career" },
    headline: {
      prefix: "Great Work Starts With",
      accentPart: "Great People.",
    },
    assets: {
      skyEllipses: `${aboutHeroBase}/sky-ellipses.svg`,
      heroBackground: `${aboutHeroBase}/hero-scene.png`,
      breadcrumbArrow: `${aboutHeroBase}/breadcrumb-arrow.svg`,
      bannerVideo: `${careersBase}/banner-video.mp4`,
    },
  },
  highlights: [
    {
      id: "collaboration",
      label: "Collaborative Team Culture",
      iconSrc: `${careersBase}/collaboration.svg`,
    },
    {
      id: "growth",
      label: "Career Growth Opportunities",
      iconSrc: `${careersBase}/career-growth.svg`,
    },
    {
      id: "innovation",
      label: "Work on Innovative Projects",
      iconSrc: `${careersBase}/innovation.svg`,
    },
    {
      id: "learning",
      label: "Continuous Learning & Development",
      iconSrc: `${careersBase}/learning.svg`,
    },
  ],
  openings: {
    header: {
      index: "002",
      title: "Open Positions",
      tag: "#We Are Hiring",
    },
    headline: {
      lineOne: "Find Your Next Opportunity",
      accent: "With Us.",
    },
    description:
      "Explore our open positions, discover exciting career opportunities, and join a team where your skills, ideas, and ambitions can grow.",
    megaphoneSrc: `${careersBase}/megaphone.png`,
    sectionLine: "/images/pages/home/about/section-line.svg",
    cta: {
      label: "View Details",
      variant: "blur",
    },
    jobs: [
      {
        id: "job-1",
        category: "Business",
        title: "International Marketing & Lead Generation Manager",
        meta: "Dhaka Office (Aftabnagar, E Block) | Full-Time | 4-6 years",
        href: "/contact",
      },
      {
        id: "job-2",
        category: "Development",
        title: "International Marketing & Lead Generation Manager",
        meta: "Dhaka Office (Aftabnagar, E Block) | Full-Time | 4-6 years",
        href: "/contact",
      },
      {
        id: "job-3",
        category: "Creative",
        title: "International Marketing & Lead Generation Manager",
        meta: "Dhaka Office (Aftabnagar, E Block) | Full-Time | 4-6 years",
        href: "/contact",
      },
      {
        id: "job-4",
        category: "Business",
        title: "International Marketing & Lead Generation Manager",
        meta: "Dhaka Office (Aftabnagar, E Block) | Full-Time | 4-6 years",
        href: "/contact",
      },
      {
        id: "job-5",
        category: "Business",
        title: "International Marketing & Lead Generation Manager",
        meta: "Dhaka Office (Aftabnagar, E Block) | Full-Time | 4-6 years",
        href: "/contact",
      },
      {
        id: "job-6",
        category: "Business",
        title: "International Marketing & Lead Generation Manager",
        meta: "Dhaka Office (Aftabnagar, E Block) | Full-Time | 4-6 years",
        comingSoon: true,
      },
    ],
  },
  benefits: {
    header: {
      index: "003",
      title: "Employee Benefits",
      tag: "#Real-World Solutions",
    },
    headline: {
      lineOne: "Discover the Benefits of",
      accent: "Joining Inforisen.",
    },
    cta: {
      label: "Know About Us",
      href: "/about",
      variant: "white",
    },
    items: [
      {
        id: "b1",
        index: "01",
        title: "Modern On-Site Workplace",
        description:
          "Work in a collaborative office environment designed for teamwork, creativity, and productivity.",
      },
      {
        id: "b2",
        index: "02",
        title: "Festival Bonuses",
        description:
          "Celebrate special occasions with festival bonuses and rewards that make every celebration more meaningful.",
      },
      {
        id: "b3",
        index: "03",
        title: "Paid Leave & Holidays",
        description:
          "Enjoy annual leave, sick leave, and public holidays to maintain a healthy work-life balance.",
      },
      {
        id: "b4",
        index: "04",
        title: "Career Growth Opportunities",
        description:
          "Grow your career through hands-on experience, skill development, and opportunities to take on new challenges.",
      },
      {
        id: "b5",
        index: "05",
        title: "Health & Wellness Support",
        description:
          "Your well-being matters. Access employee wellness benefits designed to support a healthier work life.",
      },
      {
        id: "b6",
        index: "06",
        title: "Performance-Based Rewards",
        description:
          "Get recognized and rewarded for outstanding performance, dedication, and meaningful contributions.",
      },
      {
        id: "b7",
        index: "07",
        title: "Team Events & Activities",
        description:
          "Build strong connections through team outings, celebrations, and engaging workplace activities.",
      },
      {
        id: "b8",
        index: "08",
        title: "Employee Referral Rewards",
        description:
          "Help us discover great talent and receive rewards for successful employee referrals.",
      },
      {
        id: "b9",
        index: "09",
        title: "Learning & Mentorship",
        description:
          "Learn from experienced professionals, strengthen your skills, and grow with continuous guidance.",
      },
    ],
  },
  gallery: {
    wideSrc: `${aboutHeroBase}/carousel-wide.jpg`,
    narrowSrc: `${aboutHeroBase}/carousel-narrow.jpg`,
  },
};
