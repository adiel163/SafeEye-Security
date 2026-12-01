import React from "react";
import { siteConfig } from "@/data/site";
import { ClipboardCheck, FileCheck, Wrench, Smartphone } from "lucide-react";
import { SurveyButton } from "./SurveyButton";

export const ProcessTimeline: React.FC = () => {
  const stepIcons = [
    <ClipboardCheck key="step-1" className="w-5 h-5 text-[#0F1E36]" />,
    <FileCheck key="step-2" className="w-5 h-5 text-[#0F1E36]" />,
    <Wrench key="step-3" className="w-5 h-5 text-[#0F1E36]" />,
    <Smartphone key="step-4" className="w-5 h-5 text-[#0F1E36]" />,
  ];

  return (
    <section id="how-it-works" className="scroll-mt-24 py-16 sm:py-24 bg-[#F4F7FA] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-[#CBD5E1] text-[#0F1E36] text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <span>Engineering Standard</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F1E36] tracking-tight">
            Our 4-Step Installation Process
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            From initial site inspection to smartphone training, here is how SafeEye Security delivers neat, dependable installations across Benin City.
          </p>
        </div>

        {/* 4-Step Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {siteConfig.processTimeline.map((step, idx) => (
            <div
              key={step.number}
              className="bg-white rounded-xl p-6 sm:p-7 border border-[#CBD5E1] shadow-xs flex flex-col justify-between hover:border-[#94A3B8] transition-colors"
            >
              <div>
                {/* Number & Icon Header */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl font-black text-[#CBD5E1] tracking-tight">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-[#F4F7FA] border border-[#CBD5E1] flex items-center justify-center">
                    {stepIcons[idx]}
                  </div>
                </div>

                {/* Subtitle / Tagline */}
                <span className="text-[11px] font-bold text-[#134E6F] uppercase tracking-wider block mb-1">
                  {step.tagline}
                </span>

                {/* Title */}
                <h3 className="text-lg font-bold text-[#0F1E36] leading-snug mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Phase {step.number}</span>
                <span className="text-[#162B4D] font-semibold">Benin City On-Site</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Strip */}
        <div className="mt-14 text-center flex flex-col items-center justify-center gap-4">
          <SurveyButton variant="primary" text="Request a Site Survey" showSubtext={false} />
        </div>

      </div>
    </section>
  );
};
