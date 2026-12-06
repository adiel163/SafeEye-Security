"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/site";
import { ClipboardCheck, FileCheck, Wrench, Smartphone } from "lucide-react";
import { AccordionDrawer } from "./AccordionDrawer";

export const ProcessTimeline: React.FC = () => {
  // Independent per-step open/closed state so each phase toggles on its own click
  const [expandedSteps, setExpandedSteps] = useState<Record<string, boolean>>({
    "01": true,
  });

  const toggleStep = (stepNumber: string) => {
    setExpandedSteps((prev) => ({
      ...prev,
      [stepNumber]: !prev[stepNumber],
    }));
  };

  const stepIcons = [
    <ClipboardCheck key="step-1" className="w-4 h-4 text-[#0F1E36]" />,
    <FileCheck key="step-2" className="w-4 h-4 text-[#0F1E36]" />,
    <Wrench key="step-3" className="w-4 h-4 text-[#0F1E36]" />,
    <Smartphone key="step-4" className="w-4 h-4 text-[#0F1E36]" />,
  ];

  return (
    <section id="how-it-works" className="scroll-mt-24 py-16 sm:py-24 bg-[#F4F7FA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-white text-[#0F1E36] text-xs font-bold uppercase tracking-wider mb-3.5">
            <span>Engineering Standard</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F1E36] tracking-tight">
            Our 4-Step Installation Process
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Tap any phase below to see how SafeEye Security delivers neat, dependable installations across Benin City.
          </p>
        </div>

        {/* 4-Step Collapsible Accordion List */}
        <div className="space-y-4">
          {siteConfig.processTimeline.map((step, idx) => {
            const isOpen = Boolean(expandedSteps[step.number]);
            return (
              <AccordionDrawer
                key={step.number}
                id={`process-step-${step.number}`}
                isOpen={isOpen}
                onToggle={() => toggleStep(step.number)}
                surface="on-light"
                buttonClassName="px-4 sm:px-6 py-4 sm:py-5"
                contentClassName="px-4 sm:px-6 pb-5 pt-1"
                header={
                  <div className="flex items-center gap-3.5">
                    <span className="text-lg sm:text-xl font-black text-[#94A3B8] tabular-nums w-7 shrink-0">
                      {step.number}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-[#F4F7FA] flex items-center justify-center shrink-0">
                      {stepIcons[idx]}
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold text-[#134E6F] uppercase tracking-wider block">
                        {step.tagline}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-[#0F1E36] leading-snug">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                }
              >
                <div className="pl-0 sm:pl-[5.5rem] space-y-2.5">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                  <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#162B4D] bg-[#F4F7FA] px-2.5 py-1 rounded-md">
                    <span>Phase {step.number}</span>
                    <span className="text-[#94A3B8]">•</span>
                    <span>Benin City On-Site</span>
                  </div>
                </div>
              </AccordionDrawer>
            );
          })}
        </div>

      </div>
    </section>
  );
};
