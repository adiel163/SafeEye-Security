"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/site";
import { HelpCircle } from "lucide-react";
import { AccordionDrawer } from "./AccordionDrawer";

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First open by default

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="scroll-mt-24 pt-14 pb-24 sm:py-20 bg-white border-t border-[#E2E8F0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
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

        {/* Accordion Cards (DOM-preserved even when collapsed) */}
        <div className="space-y-3">
          {siteConfig.faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <AccordionDrawer
                key={index}
                id={`faq-answer-${index}`}
                isOpen={isOpen}
                onToggle={() => toggleAccordion(index)}
                buttonClassName="px-5 sm:px-6 py-4 sm:py-5"
                contentClassName="px-5 sm:px-6 pb-5 pt-2.5 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-[#CBD5E1]/70"
                header={
                  <span className="font-bold text-[#0F1E36] text-sm sm:text-base block">
                    {faq.question}
                  </span>
                }
              >
                {faq.answer}
              </AccordionDrawer>
            );
          })}
        </div>

      </div>
    </section>
  );
};
