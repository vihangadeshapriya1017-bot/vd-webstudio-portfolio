import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: "Home",
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "VD WEBSTUDIO",
    "Best Web Designer in Sri Lanka",
    "Professional Web Design Matara",
    "VD WEBSTUDIO Portfolio",
    "Custom Web Development Sri Lanka",
    "High-quality Business Websites",
    "Next.js agency Sri Lanka",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.siteUrl,
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: site.portfolioScreenshot,
        width: 1600,
        height: 1000,
        alt: `${site.name} featured work`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.portfolioScreenshot],
  },
  icons: {
    icon: [
      { url: site.logoSrc, type: "image/png", sizes: "32x32" },
      { url: site.logoSrc, type: "image/png", sizes: "16x16" },
    ],
    shortcut: [{ url: site.logoSrc, type: "image/png" }],
    apple: [{ url: site.logoSrc, type: "image/png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050508",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="min-h-screen bg-[#050508] font-sans antialiased text-zinc-100">
        {children}
      </body>
    </html>
  );
}
