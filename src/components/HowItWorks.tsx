import React from "react";
import { siteConfig } from "@/data/site";
import { ClipboardCheck, Eye, Smartphone } from "lucide-react";
import { SurveyButton } from "./SurveyButton";

export const HowItWorks: React.FC = () => {
  const stepIcons = [
    <ClipboardCheck key="step-1" className="w-6 h-6 text-orange-400" />,
    <Eye key="step-2" className="w-6 h-6 text-orange-400" />,
    <Smartphone key="step-3" className="w-6 h-6 text-orange-400" />,
  ];

  return (
    <section id="how-it-works" className="scroll-mt-24 py-16 sm:py-20 bg-navy-900 border-b border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase font-bold tracking-widest text-orange-400 bg-orange-950/60 border border-orange-800/60 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Simple 3-Step Process
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            How It Works
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            No guesswork and no upfront charges. We inspect your property before recommending equipment.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {siteConfig.steps.map((step, index) => (
            <div
              key={step.number}
              className="relative bg-navy-950 border border-navy-800 rounded-2xl p-7 flex flex-col justify-between hover:border-orange-500/40 transition-all shadow-md"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-navy-800 border border-navy-700 flex items-center justify-center">
                    {stepIcons[index]}
                  </div>
                  <span className="text-3xl font-black text-slate-600">
                    0{step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-navy-900 text-xs text-orange-400 font-medium">
                Step {step.number} of 3
              </div>
            </div>
          ))}
        </div>

        {/* Survey Call To Action */}
        <div className="mt-12 text-center flex flex-col items-center">
          <SurveyButton variant="primary" showSubtext={true} />
        </div>

      </div>
    </section>
  );
};
