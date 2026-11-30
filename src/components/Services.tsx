import React from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { Home, Building2, ShieldCheck, ArrowRight } from "lucide-react";
import { SurveyButton } from "./SurveyButton";

export const Services: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case "Home":
        return <Home className="w-5 h-5 text-orange-400" />;
      case "Building2":
        return <Building2 className="w-5 h-5 text-orange-400" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5 text-orange-400" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-orange-400" />;
    }
  };

  return (
    <section id="services" className="scroll-mt-24 py-16 sm:py-20 bg-navy-950 border-b border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-orange-400 bg-orange-950/60 border border-orange-800/60 px-3.5 py-1.5 rounded-full inline-block mb-3">
            What We Do
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Security Services for Benin City
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Tailored CCTV installation and automated gate motors for homes, shops, and churches.
          </p>
        </div>

        {/* 3 Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteConfig.services.map((service) => (
            <div
              key={service.id}
              className="bg-navy-900 border border-navy-700/80 rounded-2xl overflow-hidden hover:border-orange-500/60 transition-all duration-300 flex flex-col group shadow-lg shadow-navy-950/50"
            >
              {/* Service Card Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 30vw"
                  loading="lazy"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* "New" Badge for Gate Automation as per PRD */}
                {service.badge && (
                  <div className="absolute top-3 left-3 bg-orange-600 text-white font-extrabold text-xs px-2.5 py-1 rounded-md shadow-md uppercase tracking-wider">
                    {service.badge}
                  </div>
                )}

                {/* AI Label */}
                <div className="absolute bottom-2 right-2 bg-navy-950/80 backdrop-blur-sm text-[10px] text-slate-300 px-2 py-0.5 rounded border border-navy-700">
                  AI illustration
                </div>
              </div>

              {/* Service Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="p-2 bg-navy-800 rounded-lg border border-navy-700">
                      {getIcon(service.iconName)}
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-navy-800/80">
                  <p className="text-xs text-slate-400 mb-3">
                    Camera count & equipment decided on-site.
                  </p>
                  <SurveyButton variant="header" className="w-full text-center text-sm" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
