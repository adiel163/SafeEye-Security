import React from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PackageComparison } from "@/components/PackageComparison";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { FAQ } from "@/components/FAQ";
import { PastInstalls } from "@/components/PastInstalls";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      {/* 1. Corporate Header with Top Trust Bar */}
      <Header />

      <main className="flex-grow">
        {/* 2. Authoritative Hero with Benin City Trust Badges & Direct Survey CTA */}
        <Hero />

        {/* 3. Clear Package Comparison (4-Camera Home, 8-Camera Shop/Church, Solar Gate) */}
        <PackageComparison />

        {/* 4. 4-Step Installation Process Timeline */}
        <ProcessTimeline />

        {/* 5. Clean FAQ Accordion */}
        <FAQ />

        {/* 6. Installation Architecture Concepts */}
        <PastInstalls />

        {/* 7. Benin City & Ikpoba Hill Service Coverage */}
        <Location />
      </main>

      {/* 8. Solid Structural Corporate Footer */}
      <Footer />
    </div>
  );
}
