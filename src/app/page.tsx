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
        {/* 2. Hero with Value Proposition */}
        <Hero />

        {/* 3. Concise Surveillance & Gate Automation Overview + Link to /packages */}
        <PastInstalls />

        {/* 4. Collapsible Benin City & Ikpoba Hill Service Coverage */}
        <Location />
      </main>

      {/* 5. Logo-Only Dark Navy Footer with Operations Details */}
      <Footer />

      {/* 6. Collapsible FAQ Section Placed After Footer on Home Page */}
      <FAQ />
    </div>
  );
}
