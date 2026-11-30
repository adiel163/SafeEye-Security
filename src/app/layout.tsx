import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { Chatbot } from "@/components/Chatbot";
import { SurveyModalManager } from "@/components/SurveyModalManager";

export const viewport: Viewport = {
  themeColor: "#071326",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://safeeye-security.vercel.app"),
  title: "SafeEye Security: CCTV and gate automation in Ikpoba Hill, Benin City",
  description:
    "SafeEye Security provides CCTV installation and gate automation for homes, shops, and churches in Ikpoba Hill, Benin City. Watch your property from your phone, day or night. Request a site survey.",
  keywords: [
    "CCTV Benin City",
    "Security cameras Ikpoba Hill",
    "Gate automation Benin City",
    "SafeEye Security",
    "CCTV for churches Benin City",
    "Home CCTV installation Edo State",
  ],
  authors: [{ name: siteConfig.owner }],
  creator: siteConfig.businessName,
  openGraph: {
    title: "SafeEye Security: CCTV and gate automation in Ikpoba Hill, Benin City",
    description:
      "Watch your property from your phone, day or night. Professional CCTV and gate automation for homes, shops and churches in Ikpoba Hill, Benin City.",
    url: "https://safeeye-security.vercel.app",
    siteName: siteConfig.businessName,
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "SafeEye Security CCTV installation in Benin City",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SafeEye Security: CCTV and gate automation in Ikpoba Hill, Benin City",
    description: "Watch your property from your phone, day or night. In-person site survey before quote.",
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.businessName,
    description: siteConfig.headline,
    founder: {
      "@type": "Person",
      name: siteConfig.owner,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ikpoba Hill, Benin City",
      addressRegion: "Edo State",
      addressCountry: "Nigeria",
    },
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Ikpoba Hill",
      },
      {
        "@type": "AdministrativeArea",
        name: "Benin City",
      },
      {
        "@type": "AdministrativeArea",
        name: "Edo State",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Security Installation Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Home CCTV Installation",
            description: "Mobile viewing and night vision security camera setup for residences.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Shop and Church CCTV Installation",
            description: "Multi-camera security coverage for commercial retail and worship compounds.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Gate Automation",
            description: "Automatic motorized sliding gate installation for compound access.",
          },
        },
      ],
    },
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-navy-950 text-slate-100 antialiased selection:bg-orange-500 selection:text-white relative min-h-screen">
        {children}
        
        {/* Globally mounted interactive survey booking modal */}
        <SurveyModalManager />

        {/* Globally mounted floating SafeEye Security Virtual Assistant */}
        <Chatbot />
      </body>
    </html>
  );
}
