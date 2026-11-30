"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/site";
import { SurveyButton } from "./SurveyButton";
import { Shield, Menu, X } from "lucide-react";

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "How it works", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
    { label: "Location", href: "#location" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-navy-950/90 backdrop-blur-md border-b border-navy-800 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <a
            href="#"
            className="flex items-center gap-2.5 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-lg"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center text-white shadow-md shadow-orange-600/30">
              <Shield className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black tracking-tight text-white block leading-none">
                {siteConfig.businessName}
              </span>
              <span className="text-[11px] font-medium text-orange-400 tracking-wider uppercase block mt-1">
                {siteConfig.area}
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-orange-400 transition-colors focus:outline-none focus:text-orange-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Survey Button */}
          <div className="hidden sm:flex items-center">
            <SurveyButton variant="header" />
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <div className="sm:hidden">
              <SurveyButton variant="header" />
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-navy-900 border-b border-navy-800 px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 text-base font-medium text-slate-200 hover:text-orange-400 hover:bg-navy-800 rounded-lg transition"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-navy-800">
            <SurveyButton variant="primary" className="w-full text-center" showSubtext={true} />
          </div>
        </div>
      )}
    </header>
  );
};
