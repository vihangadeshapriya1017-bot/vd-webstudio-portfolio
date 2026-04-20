import type { Metadata } from "next";
import { BackgroundMist } from "@/components/BackgroundMist";
import { ContactSection } from "@/components/ContactSection";
import { GetStartedSection } from "@/components/GetStartedSection";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { OurServicesSection } from "@/components/OurServicesSection";
import { SectionReveal } from "@/components/SectionReveal";
import { SeoSchema } from "@/components/SeoSchema";
import { WorkShowcase } from "@/components/WorkShowcase";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteHero } from "@/components/SiteHero";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Home",
  description: site.description,
  path: "/",
});

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    serviceType: "WebDesignService",
    name: site.name,
    description: site.description,
    url: site.siteUrl,
    email: site.email,
    telephone: site.whatsappDisplay,
    logo: `${site.siteUrl}${site.logoSrc}`,
    sameAs: [site.tgFashionUrl],
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "VD WEBSTUDIO Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business websites" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "E-commerce development" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Portfolio websites" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web application development" } },
      ],
    },
  };

  return (
    <>
      <SeoSchema data={jsonLd} />
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden
      >
        <div className="absolute -left-[25%] top-[-15%] h-[min(55vh,520px)] w-[min(55vh,520px)] rounded-full bg-cyan-500/[0.08] blur-[100px]" />
        <div className="absolute -right-[20%] top-[25%] h-[min(45vh,440px)] w-[min(45vh,440px)] rounded-full bg-violet-500/[0.06] blur-[90px]" />
        <div className="absolute bottom-[-10%] left-[20%] h-[min(40vh,380px)] w-[min(40vh,380px)] rounded-full bg-cyan-400/[0.06] blur-[80px]" />
      </div>
      <BackgroundMist />
      <div className="relative z-10 min-h-screen">
        <SiteHeader />
        <main id="main-content">
          <SectionReveal>
            <SiteHero />
          </SectionReveal>
          <SectionReveal delay={0.02}>
            <MarqueeStrip />
          </SectionReveal>
          <SectionReveal delay={0.03}>
            <WorkShowcase />
          </SectionReveal>
          <SectionReveal delay={0.04}>
            <OurServicesSection />
          </SectionReveal>
          <SectionReveal delay={0.05}>
            <ContactSection />
          </SectionReveal>
          <SectionReveal delay={0.06}>
            <GetStartedSection />
          </SectionReveal>
        </main>
        <SiteFooter />
        <WhatsAppFab />
      </div>
    </>
  );
}
