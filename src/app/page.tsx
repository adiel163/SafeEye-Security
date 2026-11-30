import React from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { HowItWorks } from "@/components/HowItWorks";
import { FAQ } from "@/components/FAQ";
import { PastInstalls } from "@/components/PastInstalls";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-navy-950 text-slate-100">
      {/* 1. Header (F1) */}
      <Header />

      <main className="flex-grow">
        {/* 2. Hero (F2) */}
        <Hero />

        {/* 3. Services (F3) */}
        <Services />

        {/* 4. How It Works (F4) */}
        <HowItWorks />

        {/* 5. FAQ (F5) */}
        <FAQ />

        {/* 6. Past Installs Honest Placeholder (F6) */}
        <PastInstalls />

        {/* 7. Location (F7) */}
        <Location />
      </main>

      {/* 8. Footer (F8) */}
      <Footer />
    </div>
  );
}
