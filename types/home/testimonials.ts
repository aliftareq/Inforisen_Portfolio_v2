export type TestimonialsSectionHeader = {
  index: string;
  title: string;
  tag: string;
};

export type TestimonialItem = {
  id: string;
  name: string;
  role: string;
  quote: string;
  date: string;
  rating: number;
  videoCoverSrc: string;
  avatarSrc: string;
  videoHref?: string;
};

export type TestimonialsData = {
  header: TestimonialsSectionHeader;
  headline: {
    lineOne: string;
    lineTwoPrefix: string;
    accent: string;
  };
  items: TestimonialItem[];
  assets: {
    sectionLine: string;
    navPrev: string;
    navNext: string;
    star: string;
    playButton: string;
  };
};