"use client";

import React from "react";
import { siteConfig } from "@/data/site";
import { ArrowRight, ClipboardCheck } from "lucide-react";

interface SurveyButtonProps {
  variant?: "primary" | "header" | "secondary";
  className?: string;
  showSubtext?: boolean;
  onClick?: () => void;
}

export const SurveyButton: React.FC<SurveyButtonProps> = ({
  variant = "primary",
  className = "",
  showSubtext = false,
  onClick,
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-4 active:scale-[0.98] cursor-pointer";

  const variantClasses = {
    primary:
      "bg-orange-600 hover:bg-orange-500 text-white px-7 py-4 text-base sm:text-lg focus:ring-orange-300 border border-orange-500 shadow-orange-950/40",
    header:
      "bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 text-sm sm:text-base focus:ring-orange-300",
    secondary:
      "bg-navy-800 hover:bg-navy-700 text-white px-6 py-3.5 text-base border border-navy-600 focus:ring-navy-400",
  };

  const handleClick = (e: React.MouseEvent) => {
    // If an onClick handler is passed, or by default trigger the survey modal
    if (onClick) {
      e.preventDefault();
      onClick();
      return;
    }

    // Check if we should open modal or external link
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
        aria-label={`${siteConfig.buttonText} - Enquire for on-site assessment`}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      >
        <ClipboardCheck className="w-5 h-5 mr-2.5 text-orange-200 group-hover:scale-110 transition-transform" />
        <span>{siteConfig.buttonText}</span>
        <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
      </a>
      {showSubtext && (
        <span className="text-xs text-slate-400 mt-2 font-medium tracking-wide">
          ⚡ {siteConfig.enquireNotice}
        </span>
      )}
    </div>
  );
};
