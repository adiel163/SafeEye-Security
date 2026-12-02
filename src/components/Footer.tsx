import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { MapPin, Clock, Users, ClipboardCheck } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F1E36] border-t border-[#1E3A66] text-slate-300 pt-12 pb-24 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Operations & Field Dispatch Info Bar */}
        <div className="mb-10 pb-8 border-b border-[#1E3A66]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#162B4D]/80 border border-[#1E3A66]">
              <MapPin className="w-4 h-4 text-[#CBD5E1] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">Operations Base</p>
                <p className="text-xs text-slate-300 mt-0.5">Ikpoba Hill, Benin City, Edo State</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#162B4D]/80 border border-[#1E3A66]">
              <Users className="w-4 h-4 text-[#CBD5E1] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">Target Clients</p>
                <p className="text-xs text-slate-300 mt-0.5">Serving Homes, Retail Stores & Churches</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#162B4D]/80 border border-[#1E3A66]">
              <Clock className="w-4 h-4 text-[#CBD5E1] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">Operating Hours</p>
                <p className="text-xs text-slate-300 mt-0.5">Mon – Sat: 8:00 AM – 6:00 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#162B4D]/80 border border-[#1E3A66]">
              <ClipboardCheck className="w-4 h-4 text-[#CBD5E1] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-[#CBD5E1]">Zero Online Guesswork</p>
                <p className="text-xs text-slate-300 mt-0.5">In-Person Physical Site Visits</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-[#1E3A66]">
          
          {/* Logo-Only Brand Mark + Description */}
          <div className="md:col-span-2 space-y-3.5">
            <Link
              href="/"
              aria-label="SafeEye Security — Back to home"
              className="inline-block focus:outline-none focus:ring-2 focus:ring-[#CBD5E1] rounded-xl"
            >
              <Image
                src="/images/safeeye-logo.jpg"
                alt="SafeEye Security — Advanced CCTV Solutions"
                width={64}
                height={64}
                className="w-16 h-16 rounded-xl object-cover border border-[#94A3B8]/40 shadow-sm shrink-0"
              />
            </Link>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
              Professional CCTV surveillance systems and automatic gate motors for residences, retail stores, and churches in {siteConfig.area}, Edo State.
            </p>
            <p className="text-xs text-[#94A3B8]">
              Owned and operated by <span className="text-white font-semibold">{siteConfig.owner}</span>.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-white mb-3.5">
              Service Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/packages" className="hover:text-white transition">Installation Packages</Link>
              </li>
              <li>
                <Link href="/packages#how-it-works" className="hover:text-white transition">4-Step Process</Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white transition">Frequently Asked Questions</Link>
              </li>
              <li>
                <Link href="/#past-installs" className="hover:text-white transition">Service Showcases</Link>
              </li>
              <li>
                <Link href="/#location" className="hover:text-white transition">Benin City Coverage</Link>
              </li>
              <li className="pt-2 border-t border-[#1E3A66]">
                <Link href="/surveys" className="text-[#94A3B8] hover:text-white transition text-xs">
                  Portal: View Survey Enquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Inspection Policy */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-white mb-3.5">
              Site Inspection Policy
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              Quotes and equipment counts are verified strictly through on-site physical evaluation in Benin City.
            </p>
            <p className="text-xs text-[#CBD5E1] font-medium">
              Zero online guesswork. Schedule an assessment to get started.
            </p>
          </div>

        </div>

        {/* Legal Disclaimers */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8] text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.businessName}. {siteConfig.area}, Nigeria.
          </p>
          <p className="text-slate-300">
            {siteConfig.disclaimers.footer}
          </p>
        </div>
      </div>
    </footer>
  );
};
