"use client";

import React, { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { Check, ShieldCheck, Info } from "lucide-react";
import { AccordionDrawer } from "./AccordionDrawer";

export const PackageComparison: React.FC = () => {
  // Independent per-card open/closed state keyed strictly by pkg.id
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
    <section id="packages" className="scroll-mt-24 py-12 sm:py-16 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F4F7FA] border border-[#CBD5E1] text-[#0F1E36] text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#162B4D]" />
            <span>Installation Packages</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F1E36] tracking-tight">
            Engineered Surveillance & Gate Automation
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            Standardized installation packages configured for homes, retail stores, and church compounds in Benin City. Expand any package below to view full hardware and power specifications.
          </p>
        </div>

        {/* Uniform Equal-Height Grid (1 col mobile, 2 cols tablet, 3 cols desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {siteConfig.packages.map((pkg) => {
            const imgData = packageImages[pkg.id as keyof typeof packageImages];
            const isPopular = pkg.badgeType === "popular";
            const isExpanded = Boolean(expandedPackages[pkg.id]);

            return (
              <div
                key={pkg.id}
                className={`flex flex-col h-full bg-white rounded-xl border transition-all duration-200 ${
                  isPopular
                    ? "border-[#0F1E36] shadow-md ring-1 ring-[#0F1E36]"
                    : "border-[#CBD5E1] hover:border-[#94A3B8] shadow-xs"
                }`}
              >
                {/* Uniform Media Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl bg-[#F4F7FA] border-b border-[#CBD5E1] shrink-0">
                  <Image
                    src={imgData.src}
                    alt={imgData.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  {/* Uniform Summary Block (aligned heights across cards) */}
                  <div className="md:min-h-[215px] flex flex-col justify-between mb-4">
                    <div>
                      <div className="mb-3 md:min-h-[30px] flex items-center">
                        <span className="text-[11px] font-bold text-[#162B4D] bg-[#F4F7FA] border border-[#CBD5E1] px-2.5 py-1 rounded-md inline-block">
                          Ideal for: {pkg.idealFor}
                        </span>
                      </div>

                      <h3 className="text-xl font-black text-[#0F1E36] leading-snug md:min-h-[3.5rem]">
                        {pkg.name}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed md:min-h-[4.25rem]">
                        {pkg.summary}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-[#E2E8F0] inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#134E6F]">
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      <span>Quote after site inspection • Inverter &amp; mobile ready</span>
                    </div>
                  </div>

                  {/* Independent Per-Card Collapsible Dropdown (pinned to uniform summary baseline) */}
                  <div>
                    <AccordionDrawer
                      id={`pkg-details-${pkg.id}`}
                      isOpen={isExpanded}
                      onToggle={() => togglePackage(pkg.id)}
                      buttonClassName="px-4 py-3"
                      contentClassName="px-4 pb-4 pt-2 border-t border-[#CBD5E1]/70 space-y-4"
                      header={
                        <span className="text-xs font-bold text-[#0F1E36] uppercase tracking-wider">
                          {isExpanded ? "Hide Full Specifications" : "View Full Specifications"}
                        </span>
                      }
                    >
                      {/* Pricing Policy Card */}
                      <div className="p-3 bg-white border border-[#CBD5E1] rounded-lg text-xs text-slate-700">
                        <p className="font-semibold text-[#0F1E36]">Pricing Policy:</p>
                        <p className="text-slate-600 mt-0.5">
                          Itemized quote provided after physical site inspection. No uninspected phone estimates.
                        </p>
                      </div>

                      {/* Full Technical Specifications List */}
                      <div className="space-y-2">
                        <p className="text-[11px] uppercase font-bold text-[#0F1E36] tracking-wider">
                          Included Hardware &amp; Power Specs:
                        </p>
                        <ul className="space-y-2 text-xs text-slate-700">
                          {pkg.specs.map((spec, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-[#134E6F] shrink-0 mt-0.5" />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </AccordionDrawer>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Concise Custom Configuration Note */}
        <div className="mt-10 p-4 sm:p-5 bg-[#F4F7FA] border border-[#CBD5E1] rounded-xl flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#E2E8F0] border border-[#CBD5E1] flex items-center justify-center shrink-0">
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
