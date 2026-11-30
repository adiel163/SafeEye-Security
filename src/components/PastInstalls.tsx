import React from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { Camera, Info } from "lucide-react";

export const PastInstalls: React.FC = () => {
  const sampleItems = [
    {
      src: "/images/home.jpg",
      title: "Residential Surveillance Layout",
      subtitle: "Full-perimeter camera coverage with smartphone live access",
    },
    {
      src: "/images/shop-church.jpg",
      title: "Retail Shop & Church Compound Layout",
      subtitle: "Multi-point coverage protecting entrances, aisles, and cash points",
    },
    {
      src: "/images/gate.jpg",
      title: "Automated Sliding Gate Motor System",
      subtitle: "Heavy steel sliding gate mechanism with remote keyfobs & solar backup",
    },
  ];

  return (
    <section id="past-installs" className="scroll-mt-24 py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Camera className="w-3.5 h-3.5 text-orange-600" />
            <span>Project Reference Illustrations</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
            Installation Architecture Concepts
          </h2>
          {/* Honest disclaimer required by PRD */}
          <div className="mt-3 inline-flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-xs text-slate-600 shadow-2xs">
            <Info className="w-4 h-4 text-orange-600 shrink-0" />
            <span>{siteConfig.disclaimers.gallery}</span>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sampleItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:border-slate-300 transition-colors"
            >
              <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-200">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 30vw"
                  loading="lazy"
                  className="object-cover"
                />
                <div className="absolute top-2.5 right-2.5 bg-slate-900/80 text-white px-2 py-0.5 rounded text-[10px] font-medium">
                  AI Illustration
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
