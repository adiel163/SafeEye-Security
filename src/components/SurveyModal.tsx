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

  // Close on Escape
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm animate-fade-in"
    >
      <div 
        className="relative w-full max-w-lg bg-navy-900 border border-navy-700 rounded-2xl shadow-2xl p-6 sm:p-8 text-slate-100 overflow-hidden max-h-[92vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg hover:bg-navy-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedRef ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 bg-green-900/40 border border-green-500/50 text-green-400 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 id="survey-modal-title" className="text-2xl font-bold text-white">
              Survey Request Received!
            </h3>
            <div className="bg-navy-800 border border-navy-700 p-4 rounded-xl text-left">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Reference ID</p>
              <p className="text-xl font-mono font-bold text-orange-400">{submittedRef}</p>
              <p className="text-xs text-slate-400 mt-2">
                Property: <span className="text-slate-200 font-medium">{propertyType}</span> in{" "}
                <span className="text-slate-200 font-medium">{location}</span>
              </p>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Thank you, <strong className="text-white">{fullName}</strong>. SafeEye Security will contact you at{" "}
              <strong className="text-white">{phoneNumber}</strong> to schedule an on-site visit.
            </p>
            <div className="bg-amber-950/40 border border-amber-600/40 rounded-lg p-3 text-xs text-amber-200 text-left">
              <strong>Notice:</strong> As per SafeEye policy, exact equipment recommendations and quotes are provided in person during the site survey.
            </div>
            <button
              onClick={resetAndClose}
              className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 px-6 rounded-xl transition"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 text-orange-400 mb-2">
              <ShieldCheck className="w-6 h-6" />
              <span className="text-xs uppercase font-bold tracking-widest text-orange-400">
                SafeEye Security Site Visit
              </span>
            </div>
            <h3 id="survey-modal-title" className="text-2xl font-bold text-white">
              Request a Site Survey
            </h3>
            <p className="text-sm text-slate-300 mt-1 mb-6">
              We visit your property in Benin City to assess blind spots, night lighting, and gate access.
            </p>

            {errorMessage && (
              <div className="mb-4 p-3 bg-red-900/40 border border-red-500 rounded-lg text-red-200 text-xs">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-orange-400" />
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Osas Osagie"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-navy-950 border border-navy-700 rounded-xl text-white placeholder-slate-500 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-orange-400" />
                  Phone Number (for call confirmation)
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 0801 234 5678"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-navy-950 border border-navy-700 rounded-xl text-white placeholder-slate-500 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-orange-400" />
                    Property Type
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value as any)}
                    className="w-full px-3 py-2.5 bg-navy-950 border border-navy-700 rounded-xl text-white text-sm focus:border-orange-500 focus:outline-none"
                  >
                    <option value="Home">Home / Residence</option>
                    <option value="Shop">Shop / Retail Store</option>
                    <option value="Church">Church / Worship Center</option>
                    <option value="Other">Compound / Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-orange-400" />
                    Location in Benin City
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ikpoba Hill, Benin City"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-navy-950 border border-navy-700 rounded-xl text-white placeholder-slate-500 text-sm focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-orange-400" />
                  Security Needs / Notes (optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Need CCTV with phone viewing, gate motor automation, or compound fence coverage."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2 bg-navy-950 border border-navy-700 rounded-xl text-white placeholder-slate-500 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>

              {/* Never Rule reminder */}
              <div className="bg-navy-950/80 border border-navy-800 p-3 rounded-lg text-xs text-slate-400 leading-relaxed">
                <span className="text-orange-400 font-semibold">Important:</span> SafeEye Security determines camera count and equipment recommendations strictly during the physical survey. No online quotes or price lists.
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-orange-600 hover:bg-orange-500 active:scale-[0.99] disabled:opacity-60 text-white font-bold py-3.5 px-6 rounded-xl transition shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Submitting Request...
                    </span>
                  ) : (
                    <span>Confirm Site Survey Request</span>
                  )}
                </button>
              </div>

              <div className="text-center pt-1">
                <a
                  href={siteConfig.surveyFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-orange-400 transition"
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
