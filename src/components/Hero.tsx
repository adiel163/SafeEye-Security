import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Smartphone, Zap, ShieldCheck, MapPin, CheckCircle2, ArrowRight } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-white pt-8 pb-16 lg:pt-14 lg:pb-20 border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headlines & Call to Action */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#F4F7FA] border border-[#CBD5E1] text-[#0F1E36] text-xs sm:text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#162B4D]"></span>
              <span>Based in {siteConfig.area}</span>
              <span className="text-[#94A3B8]">|</span>
              <span className="text-slate-600">{siteConfig.owner}</span>
            </div>

            {/* Exactly one H1 as per SEO & PRD requirements */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0F1E36] tracking-tight leading-[1.15]">
              Commercial & Residential CCTV and Gate Automation in Benin City
            </h1>

            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl">
              Engineered security installations built for Nigerian power realities. We inspect your building in person, eliminate compound blind spots, and set up live viewing on your phone.
            </p>

            {/* 3 Real Local Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F4F7FA] border border-[#CBD5E1] shadow-xs">
                <ShieldCheck className="w-5 h-5 text-[#162B4D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-[#0F1E36] leading-tight">Benin City & Edo Coverage</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">Ikpoba Hill, GRA, Uselu & more</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F4F7FA] border border-[#CBD5E1] shadow-xs">
                <Zap className="w-5 h-5 text-[#162B4D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-[#0F1E36] leading-tight">Solar & Inverter Ready</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">Records through power outages</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F4F7FA] border border-[#CBD5E1] shadow-xs">
                <Smartphone className="w-5 h-5 text-[#162B4D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-[#0F1E36] leading-tight">Mobile Phone Live View</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">Watch live anywhere on phone</p>
                </div>
              </div>
            </div>

            {/* Primary Navigation Action */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/packages"
                className="inline-flex items-center justify-center font-bold rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 active:scale-[0.98] bg-[#0F1E36] hover:bg-[#1E3A66] text-white px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base shadow-sm hover:shadow focus:ring-[#CBD5E1] border border-[#162B4D] whitespace-nowrap"
              >
                <span>View Packages &amp; Process</span>
                <ArrowRight className="w-4 h-4 ml-2 opacity-85 shrink-0" />
              </Link>
            </div>

            {/* Honest pricing policy note */}
            <div className="flex items-center gap-1.5 text-xs text-slate-600 pt-1">
              <CheckCircle2 className="w-4 h-4 text-[#134E6F] shrink-0" />
              <span>Quotes provided strictly after in-person site inspection. No unverified phone estimates.</span>
            </div>
          </div>

          {/* Right Column: Hero Image with Corporate Framing */}
          <div className="lg:col-span-5">
            <div className="bg-[#F4F7FA] p-2.5 rounded-xl border border-[#CBD5E1] shadow-md">
              <div className="relative rounded-lg overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] bg-[#E2E8F0]">
                <Image
                  src="/images/hero.jpg"
                  alt="Illustrative view of weatherproof outdoor CCTV camera installation for a residential compound in Benin City"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Caption banner below image */}
              <div className="pt-3 pb-1 px-2 flex items-center justify-between text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#162B4D]" />
                  <span className="font-semibold text-[#0F1E36]">Physical Site Verification</span>
                </div>
                <span className="text-slate-600 font-medium">Professional CCTV & Gate Motor Setup</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
