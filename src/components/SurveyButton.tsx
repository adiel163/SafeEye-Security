"use client";

import React from "react";
import { siteConfig } from "@/data/site";
import { ArrowRight, ClipboardCheck } from "lucide-react";

interface SurveyButtonProps {
  variant?: "primary" | "header" | "secondary";
  className?: string;
  showSubtext?: boolean;
  onClick?: () => void;
  text?: string;
}

export const SurveyButton: React.FC<SurveyButtonProps> = ({
  variant = "primary",
  className = "",
  showSubtext = false,
  onClick,
  text,
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-bold rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 active:scale-[0.98] cursor-pointer whitespace-nowrap";

  const variantClasses = {
    primary:
      "bg-[#0F1E36] hover:bg-[#1E3A66] text-white px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base shadow-sm hover:shadow focus:ring-[#CBD5E1] border border-[#162B4D]",
    header:
      "bg-[#0F1E36] hover:bg-[#1E3A66] text-white px-2.5 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm shadow-sm hover:shadow focus:ring-[#CBD5E1] border border-[#162B4D]",
    secondary:
      "bg-[#0F1E36] hover:bg-[#1E3A66] text-white px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base shadow-sm hover:shadow focus:ring-[#CBD5E1] border border-[#162B4D]",
  };

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      e.preventDefault();
      onClick();
      return;
    }

    if (typeof window !== "undefined") {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("open-survey-modal"));
    }
  };

  return (
    <div className="flex flex-col items-center sm:items-start group">
      <a
        href={siteConfig.surveyFormUrl}
        onClick={handleClick}
        aria-label={`${text || siteConfig.buttonText} - Enquire for on-site assessment`}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      >
        <ClipboardCheck className="w-4 h-4 mr-1.5 sm:mr-2 opacity-85 shrink-0" />
        <span>{text || siteConfig.buttonText}</span>
        <ArrowRight
          className={`w-4 h-4 ml-1.5 opacity-85 transition-transform group-hover:translate-x-0.5 shrink-0 ${
            variant === "header" ? "hidden sm:block" : ""
          }`}
        />
      </a>
      {showSubtext && (
        <span className="text-xs text-slate-500 mt-2 font-medium">
          {siteConfig.enquireNotice}
        </span>
      )}
    </div>
  );
};
