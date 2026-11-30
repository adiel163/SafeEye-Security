import React from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { Camera, Info } from "lucide-react";

export const PastInstalls: React.FC = () => {
  const sampleItems = [
    {
      src: "/images/home.jpg",
      title: "Residential CCTV Setup Concept",
      subtitle: "Multi-camera wireless mobile view configuration",
    },
    {
      src: "/images/shop-church.jpg",
      title: "Commercial & Religious Center Concept",
      subtitle: "Compound perimeter & high-ceiling entrance monitoring",
    },
    {
      src: "/images/gate.jpg",
      title: "Automated Gate Motor Concept",
      subtitle: "Heavy steel gate sliding mechanism with remote control",
    },
  ];

  return (
    <section id="past-installs" className="scroll-mt-24 py-16 sm:py-20 bg-navy-900 border-b border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-orange-400 bg-orange-950/60 border border-orange-800/60 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-3">
            <Camera className="w-3.5 h-3.5" />
            Project Visuals
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Installation Concepts
          </h2>
          {/* Honest disclaimer required by PRD F6 */}
          <div className="mt-3 inline-flex items-center gap-2 bg-navy-950 border border-navy-800 px-4 py-2 rounded-xl text-xs sm:text-sm text-slate-300">
            <Info className="w-4 h-4 text-orange-400 shrink-0" />
            <span>{siteConfig.disclaimers.gallery}</span>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sampleItems.map((item, idx) => (
            <div
              key={idx}
              className="group bg-navy-950 border border-navy-800 rounded-2xl overflow-hidden shadow-lg hover:border-navy-600 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 30vw"
                  loading="lazy"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-navy-950/85 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-semibold text-slate-300 border border-navy-700">
                  AI Illustration
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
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
