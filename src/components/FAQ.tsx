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
    <section id="faq" className="scroll-mt-24 py-16 sm:py-20 bg-navy-950 border-b border-navy-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-orange-400 bg-orange-950/60 border border-orange-800/60 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            Common Questions
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Clear answers about camera setup, night vision, gate automation, and pricing.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {siteConfig.faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-navy-900 border border-navy-800 rounded-xl overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-xl"
                >
                  <span className="font-bold text-white text-base sm:text-lg">
                    {faq.question}
                  </span>
                  <span
                    className={`p-1.5 rounded-lg bg-navy-800 text-slate-300 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-orange-400 bg-navy-700" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${index}`}
                    className="px-5 sm:px-6 pb-5 pt-1 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-navy-800/60"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Survey Call To Action Box */}
        <div className="mt-12 p-6 sm:p-8 bg-navy-900/90 border border-navy-700 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h4 className="text-lg font-bold text-white">Have more questions about your building?</h4>
            <p className="text-sm text-slate-400 mt-1">
              Schedule a site survey and our technician will inspect your premises in person.
            </p>
          </div>
          <div className="shrink-0">
            <SurveyButton variant="header" />
          </div>
        </div>

      </div>
    </section>
  );
};
