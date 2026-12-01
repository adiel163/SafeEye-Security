import React from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { MapPin, Clock, Users, ClipboardCheck } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 pt-12 pb-24 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Operations & Field Dispatch Info Bar */}
        <div className="mb-10 pb-8 border-b border-slate-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-800/60 border border-slate-800">
              <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">Operations Base</p>
                <p className="text-xs text-slate-300 mt-0.5">Ikpoba Hill, Benin City, Edo State</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-800/60 border border-slate-800">
              <Users className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">Target Clients</p>
                <p className="text-xs text-slate-300 mt-0.5">Serving Homes, Retail Stores & Churches</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-800/60 border border-slate-800">
              <Clock className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">Operating Hours</p>
                <p className="text-xs text-slate-300 mt-0.5">Mon – Sat: 8:00 AM – 6:00 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-800/60 border border-slate-800">
              <ClipboardCheck className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-orange-400">Zero Online Guesswork</p>
                <p className="text-xs text-slate-300 mt-0.5">In-Person Physical Site Visits</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3.5">
            <div className="flex items-center gap-3 text-white">
              <Image
                src="/images/safeeye-logo.jpg"
                alt="SafeEye Security — Advanced CCTV Solutions"
                width={52}
                height={52}
                className="w-12 h-12 rounded-xl object-cover border border-slate-700 shadow-sm shrink-0"
              />
              <div>
                <span className="text-xl font-black text-white block leading-tight">{siteConfig.businessName}</span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                  Advanced CCTV Solutions
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
              Professional CCTV surveillance systems and automatic gate motors for residences, retail stores, and churches in {siteConfig.area}, Edo State.
            </p>
            <p className="text-xs text-slate-400">
              Owned and operated by <span className="text-slate-200 font-semibold">{siteConfig.owner}</span>.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-200 mb-3.5">
              Service Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#packages" className="hover:text-orange-400 transition">Installation Packages</a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-orange-400 transition">4-Step Process</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-orange-400 transition">Frequently Asked Questions</a>
              </li>
              <li>
                <a href="#past-installs" className="hover:text-orange-400 transition">Field Deployments</a>
              </li>
              <li>
                <a href="#location" className="hover:text-orange-400 transition">Benin City Coverage</a>
              </li>
              <li className="pt-2 border-t border-slate-800/80">
                <a href="/surveys" className="text-slate-500 hover:text-orange-400 transition text-xs">
                  Portal: View Survey Enquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Inspection Policy */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-200 mb-3.5">
              Site Inspection Policy
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              Quotes and equipment counts are verified strictly through on-site physical evaluation in Benin City.
            </p>
            <p className="text-xs text-orange-400 font-medium">
              Zero online guesswork. Schedule an assessment to get started.
            </p>
          </div>

        </div>

        {/* Legal Disclaimers */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.businessName}. {siteConfig.area}, Nigeria.
          </p>
          <p className="text-slate-400">
            {siteConfig.disclaimers.footer}
          </p>
        </div>
      </div>
    </footer>
  );
};
