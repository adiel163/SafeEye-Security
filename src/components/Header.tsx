"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SurveyButton } from "./SurveyButton";
import { Menu, X } from "lucide-react";

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: "Packages & Process", href: "/packages" },
    { label: "FAQs", href: "/#faq" },
    { label: "Coverage Area", href: "/#location" },
  ];

  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-40 w-full transition-all bg-white border-b border-[#CBD5E1]">
      {/* Main Navbar sits flush at the very top */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-2 sm:gap-3">
          {/* Brand Home Link: compact icon + wordmark on mobile (< sm), full mark on sm+ */}
          <Link
            href="/"
            aria-label="SafeEye Security — Home"
            className="inline-flex items-center focus:outline-none focus:ring-2 focus:ring-[#162B4D] rounded-lg shrink-0"
          >
            <span className="inline-flex sm:hidden items-center gap-1.5">
              <Image
                src="/images/safeeye-icon.jpg"
                alt=""
                width={32}
                height={32}
                priority
                className="w-8 h-8 rounded-lg object-cover border border-[#CBD5E1] shadow-xs shrink-0"
              />
              <span className="text-[13px] font-black tracking-tight leading-none whitespace-nowrap">
                <span className="text-[#0F1E36]">SAFE</span>
                <span className="text-[#134E6F]">EYE</span>
              </span>
            </span>
            <Image
              src="/images/safeeye-logo.jpg"
              alt="SafeEye Security — Advanced CCTV Solutions"
              width={64}
              height={64}
              priority
              className="hidden sm:block w-14 h-14 rounded-lg object-cover border border-[#CBD5E1] shadow-xs shrink-0"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = link.href === "/packages" && pathname === "/packages";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors focus:outline-none ${
                    isActive
                      ? "text-[#0F1E36] underline underline-offset-8 decoration-2 decoration-[#134E6F]"
                      : "text-slate-600 hover:text-[#0F1E36] focus:text-[#0F1E36]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA (hidden on Home /) + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            {!isHome && <SurveyButton variant="header" text="Request a Site Survey" />}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#0F1E36] hover:bg-[#F4F7FA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#162B4D] border border-[#CBD5E1] cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible Mobile Drawer (kept in DOM for accessibility) */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!isMobileMenuOpen}
        className={`md:hidden grid transition-all duration-200 ease-in-out bg-white ${
          isMobileMenuOpen
            ? "grid-rows-[1fr] border-t border-[#E2E8F0] shadow-lg opacity-100"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <nav className="px-4 py-3 flex flex-col space-y-1">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`px-3 py-2.5 text-sm font-semibold rounded-lg transition ${
                pathname === "/" ? "bg-[#F4F7FA] text-[#0F1E36]" : "text-[#0F1E36] hover:bg-[#F4F7FA]"
              }`}
            >
              Home
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-3 py-2.5 text-sm font-semibold rounded-lg transition ${
                  link.href === "/packages" && pathname === "/packages"
                    ? "bg-[#F4F7FA] text-[#0F1E36]"
                    : "text-[#0F1E36] hover:bg-[#F4F7FA]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};
