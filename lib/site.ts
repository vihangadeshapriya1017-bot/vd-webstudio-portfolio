const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://vdwebstudio.com";

export const site = {
  name: "VD WEBSTUDIO",
  siteUrl,
  title: "VD WEBSTUDIO - High-End Digital Agency",
  description:
    "VD WEBSTUDIO Portfolio showcases high-quality business websites, custom web development in Sri Lanka, and professional web design in Matara.",
  logoSrc: "/Gemini_Generated_Image_yxnnzoyxnnzoyxnn.png",
  email: "vihangadeshapriya1017@gmail.com",
  whatsappDisplay: "0758058823",
  whatsappHref: "https://wa.me/94758058823",
  officeAddress: "Matara, Sri Lanka",
  officeHours: "Mon - Sat, 9:00 AM - 7:00 PM",
  tgFashionUrl: "https://www.tgfashion.lk",
  portfolioScreenshot: "/tgfashion-home-screenshot.png",
  socials: {
    linkedin: "https://www.linkedin.com/company/vd-webstudio",
    instagram: "https://www.instagram.com/vdwebstudio",
    facebook: "https://www.facebook.com/vdwebstudio",
    github: "https://github.com/vd-webstudio",
  },
} as const;
