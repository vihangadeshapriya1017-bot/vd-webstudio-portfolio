export type ShowcaseMockup = "macbook" | "monitor";

export type ShowcaseProject = {
  id: string;
  client: string;
  title: string;
  summary: string;
  imageSrc: string;
  mockup: ShowcaseMockup;
  href: string;
  /** Optional square/rect logo in /public */
  logoSrc?: string;
};

export const showcaseProjects: readonly ShowcaseProject[] = [
  {
    id: "tgfashion",
    client: "TG Fashion",
    title: "Premium Women's E-commerce Platform",
    summary: "A premium e-commerce platform for women's apparel.",
    imageSrc: "/tgfashion-home-screenshot.png",
    mockup: "macbook",
    href: "https://www.tgfashion.lk/",
  },
  {
    id: "shashi-south-tours",
    client: "Shashi South Tours",
    title: "Professional Tourism Website",
    summary: "A professional tourism and travel agency website.",
    imageSrc:
      "https://image.thum.io/get/width/1400/noanimate/https://shashi-south-tours.vercel.app/",
    mockup: "macbook",
    href: "https://shashi-south-tours.vercel.app/",
  },
] as const;
