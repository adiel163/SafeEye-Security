import React from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { SurveyButton } from "./SurveyButton";
import { Smartphone, Moon, ShieldCheck, MapPin } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24 border-b border-navy-800">
      {/* Background Subtle Glow */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-orange-600/10 blur-[130px] rounded-full pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headlines & Call to Action */}
          <div className="lg:col-span-7 space-y-6 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-800/80 border border-navy-700 text-orange-400 text-xs sm:text-sm font-semibold tracking-wide">
              <MapPin className="w-4 h-4 text-orange-500" />
              <span>{siteConfig.area}</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300">Mr Ikponmwosa Uhunmwangho</span>
            </div>

            {/* Exactly one H1 as per Phase 6 & Functional Requirement F2 */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.18]">
              {siteConfig.headline}
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 font-medium leading-relaxed max-w-2xl">
              {siteConfig.subheadline}
            </p>

            {/* Quick Feature Badges from Card 35 */}
            <div className="pt-1 flex flex-wrap gap-4 justify-center sm:justify-start text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5 bg-navy-900 border border-navy-800 px-3 py-1.5 rounded-lg">
                <Smartphone className="w-4 h-4 text-orange-400" />
                Live Mobile Phone View
              </span>
              <span className="inline-flex items-center gap-1.5 bg-navy-900 border border-navy-800 px-3 py-1.5 rounded-lg">
                <Moon className="w-4 h-4 text-orange-400" />
                Night Vision Ready
              </span>
              <span className="inline-flex items-center gap-1.5 bg-navy-900 border border-navy-800 px-3 py-1.5 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-orange-400" />
                Gate Automation
              </span>
            </div>

            {/* Primary Action Button */}
            <div className="pt-2 sm:pt-4">
              <SurveyButton variant="primary" showSubtext={true} />
            </div>

            <p className="text-xs text-slate-400">
              * Quotes are determined strictly after an on-site physical survey. No advance pricing.
            </p>
          </div>

          {/* Right Column: Hero Image with AI Label */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border-2 border-navy-700 shadow-2xl shadow-navy-950/80 bg-navy-900 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
              <Image
                src="/images/hero.jpg"
                alt="Professional security technician mounting a CCTV camera on a residential compound wall in Benin City"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                className="object-cover object-center"
              />
              
              {/* Mandatory AI-generated disclosure as per PRD & Card 35 */}
              <div className="absolute bottom-2.5 right-2.5 bg-navy-950/85 backdrop-blur-md px-2.5 py-1 rounded-md border border-navy-700 text-[10px] text-slate-300 font-medium tracking-wide">
                AI-generated illustration
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
