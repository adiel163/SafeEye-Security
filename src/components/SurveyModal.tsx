"use client";

import React, { useState, useEffect } from "react";
import { siteConfig } from "@/data/site";
import { X, CheckCircle2, ShieldCheck, MapPin, Building, Phone, User, FileText, ExternalLink } from "lucide-react";

interface SurveyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SurveyModal: React.FC<SurveyModalProps> = ({ isOpen, onClose }) => {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [propertyType, setPropertyType] = useState<"Home" | "Shop" | "Church" | "Other">("Home");
  const [location, setLocation] = useState("Ikpoba Hill, Benin City");
  const [notes, setNotes] = useState("");
  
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
          propertyType,
          location,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Submission failed");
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
    setNotes("");
    setErrorMessage(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="survey-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        className="relative w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 text-slate-800 overflow-hidden max-h-[92vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-2 rounded-lg hover:bg-slate-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedRef ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 border border-emerald-300 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 id="survey-modal-title" className="text-2xl font-black text-slate-900">
              Survey Request Received
            </h3>
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-left">
              <p className="text-xs uppercase tracking-wider text-slate-500 font-bold">Reference Number</p>
              <p className="text-xl font-mono font-black text-orange-600">{submittedRef}</p>
              <p className="text-xs text-slate-600 mt-2">
                Property: <span className="text-slate-900 font-semibold">{propertyType}</span> in{" "}
                <span className="text-slate-900 font-semibold">{location}</span>
              </p>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Thank you, <strong className="text-slate-900">{fullName}</strong>. SafeEye Security will contact you at{" "}
              <strong className="text-slate-900">{phoneNumber}</strong> to confirm your physical inspection date.
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 text-left">
              <strong>Official Notice:</strong> Equipment counts and itemized quotes are provided in person during the physical site survey.
            </div>
            <button
              onClick={resetAndClose}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition shadow-xs cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 text-orange-600 mb-2">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs uppercase font-bold tracking-wider text-orange-700">
                SafeEye Security On-Site Assessment
              </span>
            </div>
            <h3 id="survey-modal-title" className="text-2xl font-black text-slate-900">
              Request a Site Survey
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 mb-6">
              Our technician inspects your premises in Benin City to assess blind spots, night lighting, and gate access.
            </p>

            {errorMessage && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-orange-600" />
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Osas Osagie"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-orange-600" />
                  Phone Number (for call confirmation)
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 0801 234 5678"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-orange-600" />
                    Property Type
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value as any)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 text-sm focus:bg-white focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  >
                    <option value="Home">Home / Residence</option>
                    <option value="Shop">Shop / Retail Store</option>
                    <option value="Church">Church / Worship Center</option>
                    <option value="Other">Compound / Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-orange-600" />
                    Location in Benin City
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ikpoba Hill, Benin City"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-orange-600" />
                  Security Needs / Notes (optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Need CCTV with phone viewing, gate motor automation, or perimeter fence coverage."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              {/* Policy Reminder */}
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg text-xs text-slate-600 leading-relaxed">
                <span className="text-orange-600 font-bold">Important:</span> SafeEye Security verifies equipment and gives accurate quotes strictly during the on-site physical inspection.
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-orange-600 hover:bg-orange-700 active:scale-[0.99] disabled:opacity-60 text-white font-bold py-3.5 px-6 rounded-lg transition shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? "Submitting Request..." : "Confirm Site Survey Request"}
                </button>
              </div>

              <div className="text-center pt-1">
                <a
                  href={siteConfig.surveyFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-orange-600 transition"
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
