import React from "react";
import { siteConfig } from "@/data/site";
import { Shield } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-950 border-t border-navy-800 text-slate-400 pt-12 pb-24 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-navy-900">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-white">
                <Shield className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xl font-black text-white">{siteConfig.businessName}</span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm">
              CCTV camera systems and automated gate installation for homes, shops, and churches in {siteConfig.area}.
            </p>
            <p className="text-xs text-slate-500">
              Owned and operated by <span className="text-slate-400 font-medium">{siteConfig.owner}</span>.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-300 mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="hover:text-orange-400 transition">Services</a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-orange-400 transition">How It Works</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-orange-400 transition">Frequently Asked Questions</a>
              </li>
              <li>
                <a href="#past-installs" className="hover:text-orange-400 transition">Sample Visuals</a>
              </li>
              <li>
                <a href="#location" className="hover:text-orange-400 transition">Service Location</a>
              </li>
            </ul>
          </div>

          {/* Policy & Survey */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-300 mb-3">
              Our Policy
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              We never give quotes before a site survey. Equipment is recommended strictly after on-site physical evaluation.
            </p>
            <a
              href={siteConfig.surveyFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-orange-400 font-semibold hover:underline"
            >
              Request a Site Survey &rarr;
            </a>
          </div>

        </div>

        {/* Mandatory Disclaimers as per PRD F8 */}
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
