import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { PackageComparison } from "@/components/PackageComparison";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { Footer } from "@/components/Footer";
import { SurveyButton } from "@/components/SurveyButton";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Packages & Installation Process | SafeEye Security Benin City",
  description:
    "Explore SafeEye Security CCTV packages (4-camera home, 8-camera business & church, and solar gate automation) and our 4-step Benin City installation process.",
};

export default function PackagesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Header />

      <main className="flex-grow">
        {/* Subpage Top Banner & Breadcrumb */}
        <section className="bg-[#F4F7FA] border-b border-[#CBD5E1] py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#162B4D] hover:text-[#0F1E36] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>

            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-[#CBD5E1] text-[#0F1E36] text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-[#162B4D]" />
                <span>Packages & Engineering Workflow</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F1E36] tracking-tight">
                CCTV Packages & 4-Step Installation Process
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Compare our residential, commercial/church, and solar gate automation systems below, and review every stage from physical site survey to smartphone handover.
              </p>
            </div>
          </div>
        </section>

        {/* Packages Section */}
        <PackageComparison />

        {/* 4-Step Installation Process Section */}
        <ProcessTimeline />

        {/* Closing Survey CTA Section (#2 on /packages) */}
        <section className="py-12 sm:py-16 bg-white border-b border-[#E2E8F0]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#0F1E36] text-white rounded-2xl p-6 sm:p-10 border border-[#1E3A66] shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-center sm:text-left space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-black text-white">
                  Ready for an In-Person Site Assessment?
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                  Quotes and equipment counts are finalized strictly after our technician inspects your building in Benin City.
                </p>
              </div>
              <div className="shrink-0">
                <SurveyButton
                  variant="primary"
                  text="Request a Site Survey"
                  className="!bg-white !text-[#0F1E36] hover:!bg-[#E2E8F0] !border-[#CBD5E1]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
