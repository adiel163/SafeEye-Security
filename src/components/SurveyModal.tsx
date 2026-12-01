"use client";

import React, { useState, useEffect } from "react";
import { siteConfig } from "@/data/site";
import {
  X,
  CheckCircle2,
  ShieldCheck,
  MapPin,
  Building,
  Phone,
  User,
  Wrench,
  MessageSquare,
  AlertCircle,
  ExternalLink,
} from "lucide-react";

interface SurveyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SurveyModal: React.FC<SurveyModalProps> = ({ isOpen, onClose }) => {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState<"Home" | "Shop" | "Church" | "Office" | "Other">("Home");
  const [serviceNeeded, setServiceNeeded] = useState<
    "CCTV installation" | "Phone monitoring" | "Gate automation" | "Other"
  >("CCTV installation");
  const [additionalMessage, setAdditionalMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phoneNumber,
          location,
          propertyType,
          serviceNeeded,
          additionalMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit survey request. Please try again.");
      }

      setSubmittedRef(data.referenceNumber);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to submit request. Please try again.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmittedRef(null);
    setFullName("");
    setPhoneNumber("");
    setLocation("");
    setPropertyType("Home");
    setServiceNeeded("CCTV installation");
    setAdditionalMessage("");
    setErrorMessage(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="survey-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0F1E36]/70 backdrop-blur-xs animate-fade-in"
    >
      <div className="relative w-full max-w-lg bg-white border border-[#CBD5E1] rounded-2xl shadow-2xl p-5 sm:p-7 text-slate-800 overflow-hidden max-h-[94vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={resetAndClose}
          aria-label="Close survey form"
          className="absolute top-4 right-4 text-slate-500 hover:text-[#0F1E36] p-2 rounded-lg hover:bg-[#F4F7FA] transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedRef ? (
          /* SUCCESS STATE */
          <div className="py-4 text-center space-y-4">
            <div className="w-16 h-16 bg-[#F4F7FA] border border-[#CBD5E1] text-[#134E6F] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <h3 id="survey-modal-title" className="text-2xl font-black text-[#0F1E36]">
              Site Survey Request Received!
            </h3>

            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-[#0F1E36]">{fullName}</strong>. SafeEye Security has logged your enquiry and our engineering technician will reach out via phone/WhatsApp to schedule your physical on-site inspection.
            </p>

            {/* Reference & Summary Box */}
            <div className="bg-[#F4F7FA] border border-[#CBD5E1] p-4 rounded-xl text-left space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-[#CBD5E1] pb-2">
                <span className="uppercase tracking-wider text-slate-500 font-bold">Booking Reference:</span>
                <span className="font-mono font-black text-[#0F1E36] text-base">{submittedRef}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-slate-700 pt-1">
                <div>
                  <span className="text-slate-500 block">Contact:</span>
                  <span className="font-semibold text-[#0F1E36]">{phoneNumber}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Service Needed:</span>
                  <span className="font-semibold text-[#0F1E36]">{serviceNeeded}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Property Type:</span>
                  <span className="font-semibold text-[#0F1E36]">{propertyType}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Location:</span>
                  <span className="font-semibold text-[#0F1E36]">{location}</span>
                </div>
              </div>
            </div>

            {/* Business Rule Notice */}
            <div className="bg-[#F4F7FA] border border-[#CBD5E1] rounded-lg p-3 text-xs text-[#0F1E36] text-left leading-relaxed">
              <strong>Official SafeEye Policy:</strong> Itemized quotations and equipment recommendations are provided strictly after our physical in-person inspection of your premises. We do not provide uninspected guesswork estimates.
            </div>

            <button
              type="button"
              onClick={resetAndClose}
              className="w-full bg-[#0F1E36] hover:bg-[#1E3A66] text-white font-bold py-3 px-6 rounded-lg transition shadow-xs cursor-pointer text-sm border border-[#162B4D]"
            >
              Done & Return to Website
            </button>
          </div>
        ) : (
          /* FORM STATE */
          <div>
            <div className="flex items-center gap-2 text-[#162B4D] mb-1.5">
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span className="text-xs uppercase font-bold tracking-wider text-[#134E6F]">
                SafeEye Security Benin City
              </span>
            </div>

            <h3 id="survey-modal-title" className="text-2xl font-black text-[#0F1E36] tracking-tight">
              Request a Site Survey
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 mt-1 mb-5 leading-relaxed">
              Fill in your details below. Our field technician will visit your compound in Benin City to assess blind spots, cable runs, and power options.
            </p>

            {/* Error Message Display */}
            {errorMessage && (
              <div
                role="alert"
                className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* 1. Full Name */}
              <div>
                <label className="block text-xs font-bold text-[#0F1E36] mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#162B4D]" />
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Osas Osagie"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F4F7FA] border border-[#CBD5E1] rounded-lg text-[#0F1E36] placeholder-slate-400 text-sm focus:bg-white focus:border-[#162B4D] focus:outline-none focus:ring-1 focus:ring-[#162B4D]"
                />
              </div>

              {/* 2. Phone / WhatsApp Number */}
              <div>
                <label className="block text-xs font-bold text-[#0F1E36] mb-1 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#162B4D]" />
                  Phone Number / WhatsApp Number <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 0801 234 5678"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F4F7FA] border border-[#CBD5E1] rounded-lg text-[#0F1E36] placeholder-slate-400 text-sm focus:bg-white focus:border-[#162B4D] focus:outline-none focus:ring-1 focus:ring-[#162B4D]"
                />
              </div>

              {/* 3. Property Location */}
              <div>
                <label className="block text-xs font-bold text-[#0F1E36] mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#162B4D]" />
                  Property Location <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ikpoba Hill, GRA, or Upper Mission, Benin City"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F4F7FA] border border-[#CBD5E1] rounded-lg text-[#0F1E36] placeholder-slate-400 text-sm focus:bg-white focus:border-[#162B4D] focus:outline-none focus:ring-1 focus:ring-[#162B4D]"
                />
              </div>

              {/* 4 & 5. Property Type and Service Needed */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#0F1E36] mb-1 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-[#162B4D]" />
                    Property Type <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value as any)}
                    className="w-full px-3 py-2.5 bg-[#F4F7FA] border border-[#CBD5E1] rounded-lg text-[#0F1E36] text-sm focus:bg-white focus:border-[#162B4D] focus:outline-none focus:ring-1 focus:ring-[#162B4D] cursor-pointer"
                  >
                    <option value="Home">Home / Residence</option>
                    <option value="Shop">Shop / Retail Store</option>
                    <option value="Church">Church / Worship Center</option>
                    <option value="Office">Office / Business</option>
                    <option value="Other">Other / Compound</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0F1E36] mb-1 flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-[#162B4D]" />
                    Security Service Needed <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={serviceNeeded}
                    onChange={(e) => setServiceNeeded(e.target.value as any)}
                    className="w-full px-3 py-2.5 bg-[#F4F7FA] border border-[#CBD5E1] rounded-lg text-[#0F1E36] text-sm focus:bg-white focus:border-[#162B4D] focus:outline-none focus:ring-1 focus:ring-[#162B4D] cursor-pointer"
                  >
                    <option value="CCTV installation">CCTV installation</option>
                    <option value="Phone monitoring">Phone monitoring</option>
                    <option value="Gate automation">Gate automation</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* 6. Additional Message (Optional) */}
              <div>
                <label className="block text-xs font-bold text-[#0F1E36] mb-1 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#162B4D]" />
                  Additional Message <span className="text-slate-500 font-normal">(optional)</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Specific gate width, number of entrances, or power backup preferences."
                  value={additionalMessage}
                  onChange={(e) => setAdditionalMessage(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#F4F7FA] border border-[#CBD5E1] rounded-lg text-[#0F1E36] placeholder-slate-400 text-sm focus:bg-white focus:border-[#162B4D] focus:outline-none focus:ring-1 focus:ring-[#162B4D]"
                />
              </div>

              {/* Policy Banner (Business Rule) */}
              <div className="bg-[#F4F7FA] border border-[#CBD5E1] p-3 rounded-lg text-[11px] text-slate-600 leading-relaxed">
                <span className="text-[#0F1E36] font-bold">Important Notice:</span> SafeEye Security provides accurate quotations strictly after an in-person physical site survey. No uninspected estimates.
              </div>

              {/* Submit CTA */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#0F1E36] hover:bg-[#1E3A66] active:scale-[0.99] disabled:opacity-60 text-white font-bold py-3.5 px-6 rounded-lg transition shadow-sm flex items-center justify-center gap-2 cursor-pointer text-sm border border-[#162B4D]"
                >
                  {isSubmitting ? "Submitting Request..." : "Request a Site Survey"}
                </button>
              </div>

              <div className="text-center pt-1">
                <a
                  href={siteConfig.surveyFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-[#0F1E36] transition"
                >
                  <span>Prefer Google Form? Open external survey form</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
