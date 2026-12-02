import React from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PastInstalls } from "@/components/PastInstalls";
import { FAQ } from "@/components/FAQ";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";
import { HashRedirector } from "@/components/HashRedirector";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      {/* Redirect legacy /#packages and /#how-it-works anchor links */}
      <HashRedirector />

      {/* 1. Logo-Only Header */}
      <Header />

      <main className="flex-grow">
        {/* 2. Hero with Value Proposition & Primary Site Survey CTA */}
        <Hero />

        {/* 3. Concise Surveillance & Gate Automation Overview + Link to /packages */}
        <PastInstalls />

        {/* 4. Collapsible FAQ Accordion */}
        <FAQ />

        {/* 5. Collapsible Benin City & Ikpoba Hill Service Coverage */}
        <Location />
      </main>

      {/* 6. Logo-Only Footer with Operations Details */}
      <Footer />
    </div>
  );
}
