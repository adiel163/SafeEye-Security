import React from "react";
import { siteConfig } from "@/data/site";
import { ClipboardCheck, FileCheck, Wrench, Smartphone, ArrowRight } from "lucide-react";
import { SurveyButton } from "./SurveyButton";

export const ProcessTimeline: React.FC = () => {
  const stepIcons = [
    <ClipboardCheck key="step-1" className="w-5 h-5 text-orange-600" />,
    <FileCheck key="step-2" className="w-5 h-5 text-orange-600" />,
    <Wrench key="step-3" className="w-5 h-5 text-orange-600" />,
    <Smartphone key="step-4" className="w-5 h-5 text-orange-600" />,
  ];

  return (
    <section id="how-it-works" className="scroll-mt-24 py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <span>Engineering Standard</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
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
              className="bg-white rounded-xl p-6 sm:p-7 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-colors"
            >
              <div>
                {/* Number & Icon Header */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl font-black text-slate-300 tracking-tight">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-orange-50 border border-orange-100 flex items-center justify-center">
                    {stepIcons[idx]}
                  </div>
                </div>

                {/* Subtitle / Tagline */}
                <span className="text-[11px] font-bold text-orange-600 uppercase tracking-wider block mb-1">
                  {step.tagline}
                </span>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 leading-snug mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Phase {step.number}</span>
                <span className="text-orange-600 font-semibold">Benin City On-Site</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Strip */}
        <div className="mt-14 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <SurveyButton variant="primary" text="Book Your On-Site Inspection" showSubtext={false} />
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center font-bold rounded-lg px-5 py-3.5 bg-white text-slate-800 text-sm border border-slate-300 hover:bg-slate-50 shadow-xs transition"
          >
            <span>Ask a Question on WhatsApp</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
