"use client";

import React, { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { Check, ShieldCheck, Info, ChevronDown } from "lucide-react";

export const PackageComparison: React.FC = () => {
  const [expandedPackages, setExpandedPackages] = useState<Record<string, boolean>>({});

  const togglePackage = (id: string) => {
    setExpandedPackages((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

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
    <section id="packages" className="scroll-mt-24 py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#F4F7FA] text-[#0F1E36] text-xs font-bold uppercase tracking-wider mb-3.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#162B4D]" />
            <span>Installation Packages</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F1E36] tracking-tight">
            Engineered Surveillance &amp; Gate Automation
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            Standardized installation packages configured for homes, retail stores, and church compounds in Benin City. Expand any package below to view its specific hardware and power specifications.
          </p>
        </div>

        {/* Equal-Proportioned Card Grid (1 col mobile, 2 cols tablet, 3 cols desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {siteConfig.packages.map((pkg) => {
            const imgData = packageImages[pkg.id as keyof typeof packageImages];
            const isPopular = pkg.badgeType === "popular";
            const isExpanded = Boolean(expandedPackages[pkg.id]);
            const specificsTitle = pkg.badge ? `${pkg.badge} Specifics` : `${pkg.name} Specifics`;

            return (
              <div
                key={pkg.id}
                className={`flex flex-col bg-white rounded-xl border overflow-hidden transition-all duration-200 ${
                  isPopular
                    ? "border-[#0F1E36] shadow-md ring-1 ring-[#0F1E36]"
                    : "border-[#CBD5E1] hover:border-[#94A3B8] shadow-xs"
                }`}
              >
                {/* Uniform Media Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F7FA] border-b border-[#CBD5E1] shrink-0">
                  <Image
                    src={imgData.src}
                    alt={imgData.alt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>

                {/* Equalized Card Summary Body */}
                <div className="p-5 sm:p-6 flex flex-col">
                  {/* Badge positioned cleanly above text */}
                  <div className="mb-3 min-h-[26px] flex items-center">
                    {pkg.badge && (
                      <span
                        className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded uppercase tracking-wider ${
                          isPopular
                            ? "bg-[#0F1E36] text-white"
                            : "bg-[#162B4D] text-white"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  {/* Aligned Summary Block */}
                  <div className="mb-3 md:min-h-[2.75rem] flex items-start">
                    <span className="text-[11px] font-bold text-[#162B4D] bg-[#F4F7FA] px-2.5 py-1 rounded-md inline-block leading-snug">
                      Ideal for: {pkg.idealFor}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-[#0F1E36] leading-snug md:min-h-[3.5rem]">
                    {pkg.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed md:min-h-[4.25rem]">
                    {pkg.summary}
                  </p>

                  <div className="mt-3 pt-3 border-t border-[#E2E8F0] md:min-h-[2.75rem] flex items-center gap-1.5 text-[11px] font-semibold text-[#134E6F]">
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>Quote after site inspection • Inverter &amp; mobile ready</span>
                  </div>
                </div>

                {/* Jumia-Style Flush Accordion Dropdown Trigger & Spec Table */}
                <div className="border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => togglePackage(pkg.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`pkg-specifics-${pkg.id}`}
                    className={`w-full px-5 sm:px-6 py-3.5 min-h-[60px] flex items-center justify-between gap-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#162B4D] cursor-pointer ${
                      isExpanded ? "bg-[#F1F5F9]" : "bg-[#F8FAFC] hover:bg-[#F1F5F9]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block text-xs font-extrabold uppercase tracking-wide text-[#0F1E36] truncate">
                        {specificsTitle}
                      </span>
                      <span className="block text-[11px] font-medium text-slate-500 mt-0.5">
                        {isExpanded ? "Hide hardware & power details" : "View hardware & power details"}
                      </span>
                    </div>
                    <span
                      className={`w-7 h-7 rounded-md flex items-center justify-center transition-all duration-200 shrink-0 ${
                        isExpanded
                          ? "rotate-180 bg-[#0F1E36] text-white"
                          : "bg-white text-[#0F1E36] border border-[#CBD5E1]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  <div
                    id={`pkg-specifics-${pkg.id}`}
                    aria-hidden={!isExpanded}
                    className={`grid transition-all duration-200 ease-in-out ${
                      isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 py-4 bg-white border-t border-[#E2E8F0] space-y-3.5">
                        {/* Jumia-style bordered specification rows */}
                        <div className="rounded-lg border border-[#E2E8F0] overflow-hidden divide-y divide-[#E2E8F0]">
                          <div className="bg-[#F4F7FA] px-3.5 py-2 flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F1E36]">
                              {specificsTitle}
                            </span>
                            <span className="text-[10px] font-semibold text-[#134E6F] uppercase tracking-wider">
                              {pkg.specs.length} Key Specs
                            </span>
                          </div>
                          {pkg.specs.map((spec, idx) => (
                            <div
                              key={idx}
                              className="px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-slate-700 odd:bg-white even:bg-[#F8FAFC]"
                            >
                              <Check className="w-3.5 h-3.5 text-[#134E6F] shrink-0 mt-0.5" />
                              <span>{spec}</span>
                            </div>
                          ))}
                        </div>

                        {/* Pricing Policy Note */}
                        <div className="p-3 rounded-lg bg-[#F4F7FA] border border-[#E2E8F0] text-xs text-slate-600">
                          <span className="font-semibold text-[#0F1E36]">Pricing Policy: </span>
                          <span>
                            Itemized quote provided after physical site inspection. No uninspected phone estimates.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Concise Custom Configuration Note */}
        <div className="mt-12 p-5 sm:p-6 bg-[#F4F7FA] rounded-xl flex items-center gap-3.5">
          <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shrink-0">
            <Info className="w-4 h-4 text-[#0F1E36]" />
          </div>
          <div>
            <p className="text-xs sm:text-sm font-bold text-[#0F1E36]">
              Custom multi-compound, PTZ, and solar perimeter configurations available
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              Every property setup is finalized during our in-person engineering site survey in Benin City.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
