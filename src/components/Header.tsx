"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SurveyButton } from "./SurveyButton";
import { Menu, X } from "lucide-react";

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Packages", href: "#packages" },
    { label: "Installation Process", href: "#how-it-works" },
    { label: "FAQs", href: "#faq" },
    { label: "Coverage Area", href: "#location" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all bg-white border-b border-[#CBD5E1]">
      {/* Main Navbar sits flush at the very top */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-2">
          {/* Logo & Brand */}
          <a
            href="#"
            className="flex items-center gap-2.5 sm:gap-3 focus:outline-none focus:ring-2 focus:ring-[#162B4D] rounded-lg group min-w-0"
          >
            <Image
              src="/images/safeeye-logo.jpg"
              alt="SafeEye Security — Advanced CCTV Solutions"
              width={48}
              height={48}
              priority
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover border border-[#CBD5E1] shadow-xs shrink-0"
            />
            <div className="min-w-0">
              <span className="text-lg sm:text-2xl font-black tracking-tight text-[#0F1E36] block leading-tight">
                SafeEye<span className="text-[#134E6F]">.</span>
              </span>
              <span className="text-[9.5px] sm:text-[11px] font-bold text-slate-500 tracking-normal sm:tracking-wider uppercase block leading-tight truncate">
                Advanced CCTV Solutions • Benin City
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-600 hover:text-[#0F1E36] transition-colors focus:outline-none focus:text-[#0F1E36]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <SurveyButton variant="primary" text="Request a Site Survey" />
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#0F1E36] hover:bg-[#F4F7FA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#162B4D] border border-[#CBD5E1]"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#CBD5E1] px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 text-base font-semibold text-slate-700 hover:text-[#0F1E36] hover:bg-[#F4F7FA] rounded-lg transition"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#E2E8F0] flex flex-col gap-2">
            <SurveyButton variant="primary" className="w-full text-center" text="Request a Site Survey" showSubtext={false} />
          </div>
        </div>
      )}
    </header>
  );
};
