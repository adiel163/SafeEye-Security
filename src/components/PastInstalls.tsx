"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Camera, Info, Home, Building2, ShieldCheck, Check, ArrowRight } from "lucide-react";
import { AccordionDrawer } from "./AccordionDrawer";

const galleryItems = [
  {
    id: "dvr-rack",
    src: "/images/gallery-dvr-rack.jpg",
    alt: "Illustrative example of a neat wall-mounted CCTV DVR/NVR rack cabinet with organized cabling and inverter backup",
    tag: "Control & Backup",
    title: "DVR Rack & Power Backup",
    caption: "Organized wall cabinet termination paired with inverter backup.",
  },
  {
    id: "conduit-wiring",
    src: "/images/gallery-conduit-wiring.jpg",
    alt: "Illustrative example of concealed exterior grey PVC conduit piping and weatherproof junction box beside a bullet CCTV camera",
    tag: "Workmanship",
    title: "Neat Conduit Wiring",
    caption: "Level PVC conduit runs into sealed IP66 weatherproof boxes.",
  },
  {
    id: "night-vision",
    src: "/images/gallery-night-vision.jpg",
    alt: "Illustrative example of clear infrared and low-light night vision compound surveillance overlooking a residential gate",
    tag: "24/7 Clarity",
    title: "Night Vision Compound View",
    caption: "Clear infrared and low-light coverage along gates and fence lines.",
  },
  {
    id: "church-shop",
    src: "/images/gallery-church-shop.jpg",
    alt: "Illustrative example of a security technician mounting a dome CCTV camera under a Nigerian church and retail plaza entrance canopy",
    tag: "Commercial & Church",
    title: "Church & Shop Installation",
    caption: "Discrete dome and bullet mounting for entrances and parking.",
  },
];

export const PastInstalls: React.FC = () => {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setExpandedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const solutionItems = [
    {
      id: "residential",
      icon: Home,
      category: "Homes & Compounds",
      title: "Residential Surveillance Layout",
      subtitle: "Full-perimeter camera coverage with smartphone live access",
      highlights: [
        "Gate, front driveway, and compound perimeter angle planning",
        "Infrared night vision positioned to cover dark fence lines",
        "Inverter & solar backup integration for continuous recording",
      ],
    },
    {
      id: "commercial-church",
      icon: Building2,
      category: "Shops & Churches",
      title: "Retail Shop & Church Compound Layout",
      subtitle: "Multi-point coverage protecting entrances, aisles, and cash points",
      highlights: [
        "Dedicated focus on cash counters, stock doors, and main exits",
        "Wide-angle compound & parking coverage for large congregations",
        "Multi-user phone viewing for owners, pastors, and managers",
      ],
    },
    {
      id: "gate-motor",
      icon: ShieldCheck,
      category: "Perimeter Access",
      title: "Automated Sliding Gate Motor System",
      subtitle: "Heavy steel sliding gate mechanism with remote keyfobs & solar backup",
      highlights: [
        "Open and close your compound gate safely from inside your vehicle",
        "Solar panel & dual battery backup engineered for power outages",
        "Infrared anti-crush obstacle sensors and manual key release",
      ],
    },
  ];

  return (
    <section id="past-installs" className="scroll-mt-24 py-16 sm:py-24 bg-[#F4F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-white text-[#0F1E36] text-xs font-bold uppercase tracking-wider mb-3.5">
            <Camera className="w-3.5 h-3.5 text-[#162B4D]" />
            <span>Service Overview</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F1E36] tracking-tight">
            Surveillance & Gate Automation Solutions
          </h2>
          <div className="mt-4 inline-flex items-center gap-2.5 bg-white px-4 py-2.5 rounded-xl text-xs text-slate-600">
            <Info className="w-4 h-4 text-[#162B4D] shrink-0" />
            <span>{siteConfig.disclaimers.gallery}</span>
          </div>
        </div>

        {/* Illustrative 4-Card Workmanship & Environment Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mb-10">
          {galleryItems.map((photo) => (
            <div
              key={photo.id}
              className="bg-white rounded-xl overflow-hidden shadow-xs hover:shadow-sm transition-shadow flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-[#E2E8F0]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <span className="text-[10px] font-bold text-[#134E6F] uppercase tracking-wider">
                  {photo.tag}
                </span>
                <h3 className="text-sm font-bold text-[#0F1E36] mt-0.5 leading-snug">
                  {photo.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Clean Text & Collapsible Dropdown Grid (No Duplicate Images) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-start">
          {solutionItems.map((item) => {
            const Icon = item.icon;
            const isOpen = !!expandedItems[item.id];

            return (
              <div
                key={item.id}
                className="bg-white rounded-xl p-6 sm:p-7 shadow-xs transition-shadow hover:shadow-sm flex flex-col gap-4"
              >
                <div className="flex items-start gap-3.5 md:min-h-[4.25rem]">
                  <div className="w-10 h-10 rounded-lg bg-[#F4F7FA] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#0F1E36]" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-[#134E6F] uppercase tracking-wider block">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold text-[#0F1E36] leading-snug mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed md:min-h-[3.75rem]">
                  {item.subtitle}
                </p>

                <AccordionDrawer
                  id={`solution-${item.id}`}
                  isOpen={isOpen}
                  onToggle={() => toggleItem(item.id)}
                  surface="on-white"
                  buttonClassName="px-4 py-3 min-h-[48px]"
                  contentClassName="px-4 pb-4 pt-1"
                  header={
                    <span className="text-xs font-bold text-[#0F1E36] uppercase tracking-wider">
                      {isOpen ? "Hide Layout Highlights" : "View Layout Highlights"}
                    </span>
                  }
                >
                  <ul className="space-y-2 text-xs text-slate-700">
                    {item.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#134E6F] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionDrawer>
              </div>
            );
          })}
        </div>

        {/* Dedicated /packages CTA Banner */}
        <div className="mt-12 p-6 sm:p-8 bg-white rounded-xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="text-center sm:text-left">
            <h3 className="text-sm sm:text-base font-bold text-[#0F1E36]">
              Explore Full Packages & 4-Step Installation Process
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Compare our 4-camera residential, 8-camera commercial/church, and solar gate kits alongside our engineering workflow.
            </p>
          </div>
          <Link
            href="/packages"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0F1E36] hover:bg-[#1E3A66] text-white text-xs sm:text-sm font-bold rounded-lg transition border border-[#162B4D] shadow-xs whitespace-nowrap shrink-0"
          >
            <span>View Packages & Process</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
