import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { Chatbot } from "@/components/Chatbot";
import { SurveyModalManager } from "@/components/SurveyModalManager";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const viewport: Viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://safeeye-security.vercel.app"),
  title: "SafeEye Security: CCTV and Gate Automation in Ikpoba Hill, Benin City",
  description:
    "SafeEye Security provides licensed CCTV installation and automatic gate systems for homes, retail shops, and churches in Benin City, Edo State. In-person site inspections and live phone viewing.",
  keywords: [
    "CCTV Benin City",
    "Security cameras Ikpoba Hill",
    "Gate automation Benin City",
    "SafeEye Security",
    "CCTV for churches Benin City",
    "Home CCTV installation Edo State",
    "Solar gate motor Benin City",
  ],
  authors: [{ name: siteConfig.owner }],
  creator: siteConfig.businessName,
  icons: {
    icon: "/images/safeeye-logo.jpg",
    apple: "/images/safeeye-logo.jpg",
  },
  openGraph: {
    title: "SafeEye Security: CCTV and Gate Automation in Ikpoba Hill, Benin City",
    description:
      "Watch your compound from your phone, day or night. Engineered CCTV and gate automation for homes, shops and churches in Benin City.",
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
    title: "SafeEye Security: CCTV and Gate Automation in Ikpoba Hill, Benin City",
    description: "In-person site survey before quote. Watch your property from your phone, day or night.",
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
    logo: "https://safeeye-security.vercel.app/images/safeeye-logo.jpg",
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
            name: "4-Camera Residential CCTV Kit",
            description: "Mobile viewing and night vision security camera setup for residences in Benin City.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "8-Camera Commercial & Church CCTV Kit",
            description: "Multi-point security surveillance for commercial stores, offices, and church compounds.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Solar Gate & Perimeter Automation",
            description: "Automatic motorized sliding and swing gate systems with remote keyfob control and solar battery backup.",
          },
        },
      ],
    },
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${fontSans.className} bg-white text-slate-800 antialiased selection:bg-orange-600 selection:text-white relative min-h-screen`}>
        {children}
        
        {/* Globally mounted interactive survey booking modal */}
        <SurveyModalManager />

        {/* Globally mounted floating SafeEye Security Virtual Assistant */}
        <Chatbot />
      </body>
    </html>
  );
}
