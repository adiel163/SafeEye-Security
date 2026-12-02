"use client";

import React from "react";
import { ChevronDown } from "lucide-react";

interface AccordionDrawerProps {
  id: string;
  isOpen: boolean;
  onToggle: () => void;
  header: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  buttonClassName?: string;
  contentClassName?: string;
}

/**
 * Accessible, DOM-preserving collapsible drawer styled in SafeEye's
 * deep navy and brushed silver-grey palette. Content stays mounted in
 * the DOM even when collapsed.
 */
export const AccordionDrawer: React.FC<AccordionDrawerProps> = ({
  id,
  isOpen,
  onToggle,
  header,
  children,
  className = "",
  buttonClassName = "",
  contentClassName = "",
}) => {
  return (
    <div
      className={`rounded-xl border transition-colors duration-200 ${
        isOpen
          ? "bg-[#F4F7FA] border-[#94A3B8] shadow-2xs"
          : "bg-white border-[#CBD5E1] hover:border-[#94A3B8]"
      } ${className}`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={id}
        className={`w-full text-left flex items-center justify-between gap-3 focus:outline-none focus:ring-2 focus:ring-[#162B4D] rounded-xl cursor-pointer ${buttonClassName}`}
      >
        <div className="flex-1 min-w-0">{header}</div>
        <span
          className={`p-1.5 rounded-md transition-all duration-200 shrink-0 ${
            isOpen
              ? "rotate-180 bg-[#0F1E36] text-white"
              : "bg-[#F4F7FA] text-[#162B4D] border border-[#CBD5E1]"
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </span>
      </button>

      <div
        id={id}
        aria-hidden={!isOpen}
        className={`grid transition-all duration-200 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <div className={contentClassName}>{children}</div>
        </div>
      </div>
    </div>
  );
};
