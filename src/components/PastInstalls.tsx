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
    <section id="past-installs" className="scroll-mt-24 py-16 sm:py-20 bg-[#F4F7FA] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-[#CBD5E1] text-[#0F1E36] text-xs font-bold uppercase tracking-wider mb-3">
            <Camera className="w-3.5 h-3.5 text-[#162B4D]" />
            <span>Service Showcases</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F1E36] tracking-tight">
            Surveillance & Gate Automation Solutions
          </h2>
          <div className="mt-3 inline-flex items-center gap-2 bg-white border border-[#CBD5E1] px-4 py-2 rounded-lg text-xs text-slate-600 shadow-2xs">
            <Info className="w-4 h-4 text-[#162B4D] shrink-0" />
            <span>{siteConfig.disclaimers.gallery}</span>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sampleItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden shadow-xs hover:border-[#94A3B8] transition-colors"
            >
              <div className="relative aspect-[4/3] w-full bg-[#E2E8F0] overflow-hidden border-b border-[#CBD5E1]">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 30vw"
                  loading="lazy"
                  className="object-cover"
                />
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="text-base font-bold text-[#0F1E36]">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1">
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
