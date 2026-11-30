"use client";

import React from "react";
import { siteConfig } from "@/data/site";
import { ArrowRight, ClipboardCheck, MessageCircle } from "lucide-react";

interface SurveyButtonProps {
  variant?: "primary" | "header" | "secondary" | "whatsapp";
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
    "inline-flex items-center justify-center font-bold rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 active:scale-[0.98] cursor-pointer text-sm sm:text-base";

  const variantClasses = {
    primary:
      "bg-orange-600 hover:bg-orange-700 text-white px-6 py-3.5 shadow-sm hover:shadow focus:ring-orange-200 border border-orange-600",
    header:
      "bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 shadow-sm hover:shadow focus:ring-orange-200 border border-orange-600",
    secondary:
      "bg-orange-600 hover:bg-orange-700 text-white px-6 py-3.5 shadow-sm hover:shadow focus:ring-orange-200 border border-orange-600",
    whatsapp:
      "bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3.5 shadow-sm hover:shadow focus:ring-emerald-200 border border-emerald-600",
  };

  if (variant === "whatsapp") {
    return (
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with SafeEye Security Benin City"
        className={`${baseClasses} ${variantClasses.whatsapp} ${className}`}
      >
        <MessageCircle className="w-4 h-4 mr-2" />
        <span>{text || siteConfig.whatsappButtonText}</span>
      </a>
    );
  }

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
        <ClipboardCheck className="w-4 h-4 mr-2 text-orange-200" />
        <span>{text || siteConfig.buttonText}</span>
        <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-0.5" />
      </a>
      {showSubtext && (
        <span className="text-xs text-slate-500 mt-2 font-medium">
          ⚡ {siteConfig.enquireNotice}
        </span>
      )}
    </div>
  );
};
