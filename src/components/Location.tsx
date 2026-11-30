import React from "react";
import { siteConfig } from "@/data/site";
import { MapPin, Navigation, ShieldCheck, Check, Clock } from "lucide-react";
import { SurveyButton } from "./SurveyButton";

export const Location: React.FC = () => {
  return (
    <section id="location" className="scroll-mt-24 py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Location Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-orange-600" />
              <span>Operations Base & Field Coverage</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Based in Ikpoba Hill, Deploying Across Greater Benin City
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              <strong className="text-slate-900">{siteConfig.businessName}</strong> maintains active operations based in{" "}
              <strong className="text-slate-900">{siteConfig.area}</strong>. Our certified field technicians provide prompt on-site security assessments for residences, commercial retail shops, and church compounds throughout Edo State.
            </p>

            {/* Coverage Zones */}
            <div className="space-y-3 pt-1">
              <h4 className="text-xs uppercase tracking-wider text-slate-900 font-bold">
                Active Service Zones Across Benin City:
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {siteConfig.contactDetails.coverageZones.map((zone, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg text-xs font-medium text-slate-800"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{zone}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Assessment Policy */}
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs text-slate-600 space-y-1">
              <p className="font-bold text-slate-900">
                Official On-Site Inspection Policy:
              </p>
              <p className="leading-relaxed">
                {siteConfig.contactDetails.pricingPolicy} We evaluate perimeter fence heights, gate motor power runs, and night-time lighting conditions before finalizing any equipment recommendation.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <SurveyButton variant="primary" text="Request a Site Survey" showSubtext={false} />
              <SurveyButton variant="whatsapp" text="Inquire via WhatsApp" />
            </div>
          </div>

          {/* Right Column: Corporate Location Card */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-600 text-white rounded-xl shadow-md shrink-0">
                  <Navigation className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{siteConfig.businessName}</h3>
                  <p className="text-orange-400 font-semibold text-xs mt-0.5">{siteConfig.area}</p>
                  <p className="text-slate-400 text-xs mt-0.5">Edo State, Nigeria</p>
                </div>
              </div>

              <div className="border-t border-slate-800 pt-5 space-y-3.5 text-xs text-slate-300">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Principal Owner:</span>
                  <span className="text-white font-medium">{siteConfig.owner}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Operating Schedule:</span>
                  <span className="text-white font-medium">{siteConfig.contactDetails.operatingHours}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Core Services:</span>
                  <span className="text-white font-medium">CCTV Surveillance & Gate Motors</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Pricing Transparency:</span>
                  <span className="text-orange-400 font-medium">Quotes given after site inspection</span>
                </div>
              </div>

              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/80 text-center">
                <p className="text-xs text-slate-300 font-medium">
                  Need a technician to inspect your compound this week?
                </p>
                <div className="mt-3 flex justify-center">
                  <SurveyButton variant="primary" text="Request a Site Survey" />
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
