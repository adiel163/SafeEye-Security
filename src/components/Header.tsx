"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/site";
import { SurveyButton } from "./SurveyButton";
import { Shield, Menu, X, MapPin, Clock, MessageCircle } from "lucide-react";

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Packages", href: "#packages" },
    { label: "Installation Process", href: "#how-it-works" },
    { label: "FAQs", href: "#faq" },
    { label: "Coverage Area", href: "#location" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all bg-white border-b border-slate-200">
      {/* Top Corporate Trust Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 sm:px-6 lg:px-8 hidden sm:block border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-orange-500" />
              <span>Base: Ikpoba Hill, Benin City, Edo State</span>
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">Serving Homes, Retail Stores & Churches</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Mon – Sat: 8:00 AM – 6:00 PM</span>
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-orange-400 font-semibold">Zero Online Guesswork — In-Person Site Visits</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <a
            href="#"
            className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-lg group"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center text-white border border-slate-800 shadow-sm group-hover:bg-orange-600 transition-colors">
              <Shield className="w-5 h-5 text-orange-400 group-hover:text-white transition-colors" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 block leading-tight">
                SafeEye<span className="text-orange-600">.</span>
              </span>
              <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase block">
                Security Systems • Benin City
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-600 hover:text-orange-600 transition-colors focus:outline-none focus:text-orange-600"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp</span>
            </a>
            <SurveyButton variant="header" />
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <SurveyButton variant="header" />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 border border-slate-200"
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
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 text-base font-semibold text-slate-700 hover:text-orange-600 hover:bg-slate-50 rounded-lg transition"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 bg-emerald-50 text-emerald-800 font-semibold text-sm border border-emerald-200 rounded-lg"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Chat on WhatsApp</span>
            </a>
            <SurveyButton variant="primary" className="w-full text-center" showSubtext={true} />
          </div>
        </div>
      )}
    </header>
  );
};
