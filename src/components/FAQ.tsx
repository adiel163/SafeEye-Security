"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/site";
import { ChevronDown, HelpCircle } from "lucide-react";
import { SurveyButton } from "./SurveyButton";

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First open by default

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="scroll-mt-24 py-16 sm:py-24 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F4F7FA] border border-[#CBD5E1] text-[#0F1E36] text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#162B4D]" />
            <span>Common Enquiries</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F1E36] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            Straightforward answers regarding phone streaming, night vision, gate automation, and physical site assessments in Benin City.
          </p>
        </div>

        {/* Accordion Cards */}
        <div className="space-y-3">
          {siteConfig.faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-xl border transition-all duration-200 ${
                  isOpen
                    ? "bg-[#F4F7FA] border-[#94A3B8] shadow-2xs"
                    : "bg-white border-[#CBD5E1] hover:border-[#94A3B8]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-[#162B4D] rounded-xl cursor-pointer"
                >
                  <span className="font-bold text-[#0F1E36] text-sm sm:text-base">
                    {faq.question}
                  </span>
                  <span
                    className={`p-1.5 rounded-md transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 bg-[#0F1E36] text-white"
                        : "bg-[#F4F7FA] text-[#162B4D] border border-[#CBD5E1]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${index}`}
                    className="px-5 sm:px-6 pb-5 pt-2 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-[#CBD5E1]/70"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Survey Help Card */}
        <div className="mt-12 p-6 sm:p-7 bg-[#F4F7FA] border border-[#CBD5E1] rounded-xl flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h4 className="text-base font-bold text-[#0F1E36]">Have a specific building layout question?</h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Book a site visit so our technician can inspect your compound walls, gates, and lighting in person.
            </p>
          </div>
          <div className="shrink-0">
            <SurveyButton variant="primary" text="Request a Site Survey" />
          </div>
        </div>

      </div>
    </section>
  );
};
