import React from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { Check, ShieldCheck, Info } from "lucide-react";
import { SurveyButton } from "./SurveyButton";

export const PackageComparison: React.FC = () => {
  const packageImages = {
    "home-4-cam": {
      src: "/images/home.jpg",
      alt: "Illustrative residential CCTV setup with live 4-camera smartphone monitoring for homes in Benin City",
    },
    "commercial-8-cam": {
      src: "/images/shop-church.jpg",
      alt: "Illustrative commercial retail plaza and church perimeter CCTV camera setup in Benin City",
    },
    "gate-automation": {
      src: "/images/gate.jpg",
      alt: "Illustrative solar-powered automatic sliding compound gate motor setup with remote keyfob control",
    },
  };

  return (
    <section id="packages" className="scroll-mt-24 py-16 sm:py-24 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F4F7FA] border border-[#CBD5E1] text-[#0F1E36] text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#162B4D]" />
            <span>Installation Packages</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F1E36] tracking-tight">
            Engineered Surveillance & Gate Automation
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            Standardized installation packages configured for homes, retail stores, and church compounds in Benin City. All setups include full mobile phone integration.
          </p>
        </div>

        {/* 3-Column Package Cards Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {siteConfig.packages.map((pkg) => {
            const imgData = packageImages[pkg.id as keyof typeof packageImages];
            const isPopular = pkg.badgeType === "popular";

            return (
              <div
                key={pkg.id}
                className={`flex flex-col bg-white rounded-xl border transition-all duration-200 ${
                  isPopular
                    ? "border-[#0F1E36] shadow-md ring-1 ring-[#0F1E36]"
                    : "border-[#CBD5E1] hover:border-[#94A3B8] shadow-xs"
                }`}
              >
                {/* Image Header with Badge */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl bg-[#F4F7FA] border-b border-[#CBD5E1]">
                  <Image
                    src={imgData.src}
                    alt={imgData.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 30vw"
                    loading="lazy"
                    className="object-cover"
                  />
                  
                  {/* Badge */}
                  {pkg.badge && (
                    <div
                      className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded shadow-xs uppercase tracking-wider border ${
                        isPopular
                          ? "bg-[#0F1E36] text-white border-[#162B4D]"
                          : "bg-[#162B4D] text-white border-[#94A3B8]/40"
                      }`}
                    >
                      {pkg.badge}
                    </div>
                  )}
                </div>

                {/* Package Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Ideal For Pill */}
                    <span className="text-[11px] font-bold text-[#162B4D] bg-[#F4F7FA] border border-[#CBD5E1] px-2.5 py-1 rounded-md inline-block mb-3">
                      Ideal for: {pkg.idealFor}
                    </span>

                    <h3 className="text-xl font-black text-[#0F1E36] leading-snug">
                      {pkg.name}
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {pkg.summary}
                    </p>

                    {/* Pricing Policy Card (Never Rule strictly kept) */}
                    <div className="mt-4 p-3 bg-[#F4F7FA] border border-[#CBD5E1] rounded-lg text-xs text-slate-700">
                      <p className="font-semibold text-[#0F1E36]">Pricing:</p>
                      <p className="text-slate-600 mt-0.5">
                        Itemized quote provided after physical site inspection. No uninspected phone estimates.
                      </p>
                    </div>

                    {/* Detailed Specifications List */}
                    <div className="mt-6 pt-5 border-t border-[#E2E8F0] space-y-2.5">
                      <p className="text-xs uppercase font-bold text-[#0F1E36] tracking-wider">
                        Package Specifications:
                      </p>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                        {pkg.specs.map((spec, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#134E6F] shrink-0 mt-0.5" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Survey Button at bottom */}
                  <div className="mt-8 pt-5 border-t border-[#E2E8F0]">
                    <SurveyButton
                      variant="primary"
                      className="w-full text-center"
                      text="Request a Site Survey"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-12 p-4 sm:p-6 bg-[#F4F7FA] border border-[#CBD5E1] rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-lg bg-[#E2E8F0] border border-[#CBD5E1] flex items-center justify-center shrink-0">
              <Info className="w-5 h-5 text-[#0F1E36]" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0F1E36]">Need a custom security configuration?</p>
              <p className="text-xs text-slate-600 mt-0.5">
                We design multi-compound links, PTZ cameras, and solar perimeter systems for large commercial properties.
              </p>
            </div>
          </div>
          <SurveyButton variant="primary" text="Request a Site Survey" />
        </div>

      </div>
    </section>
  );
};
