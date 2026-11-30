import React from "react";
import { siteConfig } from "@/data/site";
import { MapPin, Navigation, ShieldCheck, Check } from "lucide-react";
import { SurveyButton } from "./SurveyButton";

export const Location: React.FC = () => {
  const coverageAreas = [
    "Ikpoba Hill",
    "Upper Mission / Aduwawa",
    "GRA & Ring Road Area",
    "Uselu & Ugbowo",
    "Sapele Road Corridor",
    "Greater Benin City Environs",
  ];

  return (
    <section id="location" className="scroll-mt-24 py-16 sm:py-20 bg-navy-950 border-b border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Location details */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase font-bold tracking-widest text-orange-400 bg-orange-950/60 border border-orange-800/60 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Service Area & Base
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Based in Ikpoba Hill, Serving All of Benin City
            </h2>

            <p className="text-slate-300 text-base leading-relaxed">
              <strong className="text-white">{siteConfig.businessName}</strong> operates directly from{" "}
              <strong className="text-orange-400">{siteConfig.area}</strong>, providing responsive on-site security assessments for residences, commercial shops, and churches.
            </p>

            {/* Service Coverage badges */}
            <div>
              <h4 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">
                Key Coverage Locations across Benin City:
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {coverageAreas.map((area, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 bg-navy-900 border border-navy-800 px-3 py-2 rounded-xl text-xs text-slate-200"
                  >
                    <Check className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Policy note */}
            <div className="bg-navy-900 border border-navy-800 p-4 rounded-xl text-xs text-slate-400 space-y-1">
              <p className="font-semibold text-slate-300">
                On-Site Assessment Policy:
              </p>
              <p>
                {siteConfig.contactDetails.pricingPolicy} We inspect lighting conditions, fence lines, and door perimeters first.
              </p>
            </div>

            {/* Survey Button */}
            <div className="pt-2">
              <SurveyButton variant="primary" showSubtext={true} />
            </div>
          </div>

          {/* Right Column: Visual Location Card */}
          <div className="lg:col-span-5">
            <div className="bg-navy-900 border-2 border-navy-700 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
              <div 
                aria-hidden="true" 
                className="absolute -top-16 -right-16 w-44 h-44 bg-orange-600/10 blur-3xl rounded-full pointer-events-none" 
              />

              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-600 rounded-xl text-white shadow-lg shadow-orange-600/30">
                  <Navigation className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{siteConfig.businessName}</h3>
                  <p className="text-orange-400 font-medium text-sm mt-0.5">{siteConfig.area}</p>
                  <p className="text-slate-400 text-xs mt-1">Edo State, Nigeria</p>
                </div>
              </div>

              <div className="border-t border-navy-800 pt-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Principal Owner:</span>
                  <span className="text-white font-medium">{siteConfig.owner}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Core Specialty:</span>
                  <span className="text-white font-medium">CCTV & Gate Automation</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Pricing:</span>
                  <span className="text-orange-400 font-medium">Quotes given after site survey only</span>
                </div>
              </div>

              <div className="bg-navy-950 p-4 rounded-xl border border-navy-800 text-center">
                <p className="text-xs text-slate-300 font-medium">
                  Ready to secure your property in Benin City?
                </p>
                <div className="mt-3 flex justify-center">
                  <SurveyButton variant="header" />
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
