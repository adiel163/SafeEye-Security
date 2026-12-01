"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Shield,
  ArrowLeft,
  Phone,
  MapPin,
  Building,
  Calendar,
  RefreshCw,
  Wrench,
  MessageSquare,
  CheckCircle,
} from "lucide-react";

interface SurveySubmission {
  id: string;
  referenceNumber: string;
  fullName: string;
  phoneNumber: string;
  location: string;
  propertyType: "Home" | "Shop" | "Church" | "Office" | "Other";
  serviceNeeded: "CCTV installation" | "Phone monitoring" | "Gate automation" | "Other";
  additionalMessage?: string;
  notes?: string; // backwards compatibility
  status: "Pending Site Visit" | "Scheduled" | "Completed";
  createdAt: string;
}

export default function SurveysPage() {
  const [surveys, setSurveys] = useState<SurveySubmission[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSurveys = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/survey");
      const data = await res.json();
      if (data.surveys) {
        setSurveys(data.surveys);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSurveys();
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F7FA] text-slate-800 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#CBD5E1] pb-6 bg-white p-6 rounded-xl shadow-xs">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 bg-[#F4F7FA] hover:bg-[#E2E8F0] text-[#0F1E36] rounded-lg transition border border-[#CBD5E1]"
              title="Back to Landing Page"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-black text-[#0F1E36] flex items-center gap-2">
                <Shield className="w-6 h-6 text-[#162B4D]" />
                SafeEye Enquiries Portal
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Owner assessment dashboard: incoming site visit requests in Benin City
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchSurveys}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-[#F4F7FA] text-[#0F1E36] text-xs font-semibold rounded-lg border border-[#CBD5E1] transition cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <Link
              href="/"
              className="px-4 py-2 bg-[#0F1E36] hover:bg-[#1E3A66] text-white text-xs font-bold rounded-lg transition border border-[#162B4D]"
            >
              View Live Website
            </Link>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-[#CBD5E1] p-5 rounded-xl shadow-xs">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total Enquiries Received</p>
            <p className="text-3xl font-black text-[#0F1E36] mt-1">{surveys.length}</p>
          </div>
          <div className="bg-white border border-[#CBD5E1] p-5 rounded-xl shadow-xs">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Next Step</p>
            <p className="text-xl font-black text-[#134E6F] mt-1">Conduct Physical Survey</p>
          </div>
          <div className="bg-white border border-[#CBD5E1] p-5 rounded-xl shadow-xs">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Official Policy</p>
            <p className="text-xs font-semibold text-slate-700 mt-1">
              Quotes provided strictly after in-person inspection. Zero online guesswork.
            </p>
          </div>
        </div>

        {/* Survey Cards */}
        {loading ? (
          <div className="text-center py-16 text-slate-500 text-sm bg-white rounded-xl border border-[#CBD5E1]">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-[#162B4D]" />
            Loading survey requests...
          </div>
        ) : surveys.length === 0 ? (
          <div className="text-center py-16 bg-white border border-[#CBD5E1] rounded-xl p-8">
            <p className="text-[#0F1E36] font-bold">No survey requests submitted yet.</p>
            <p className="text-xs text-slate-500 mt-1">
              Submit one using any &quot;Request a Site Survey&quot; button on the home page.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {surveys.map((item) => {
              const message = item.additionalMessage || item.notes;
              return (
                <div
                  key={item.id}
                  className="bg-white border border-[#CBD5E1] hover:border-[#94A3B8] rounded-xl p-5 space-y-4 shadow-xs transition flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[11px] font-mono font-bold bg-[#F4F7FA] text-[#0F1E36] px-2.5 py-1 rounded border border-[#CBD5E1] inline-block">
                          {item.referenceNumber}
                        </span>
                        <h3 className="text-lg font-bold text-[#0F1E36] mt-1.5">{item.fullName}</h3>
                      </div>
                      <span className="text-xs font-semibold bg-[#F4F7FA] text-[#162B4D] border border-[#CBD5E1] px-2.5 py-1 rounded-full">
                        {item.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#162B4D] shrink-0" />
                        <span className="font-semibold text-[#0F1E36]">{item.phoneNumber}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5 text-[#162B4D] shrink-0" />
                        <span>Type: {item.propertyType}</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:col-span-2">
                        <Wrench className="w-3.5 h-3.5 text-[#162B4D] shrink-0" />
                        <span className="font-medium text-slate-800">Service: {item.serviceNeeded || "CCTV installation"}</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:col-span-2">
                        <MapPin className="w-3.5 h-3.5 text-[#162B4D] shrink-0" />
                        <span>Location: {item.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:col-span-2 text-slate-500">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>Submitted: {new Date(item.createdAt).toLocaleString()}</span>
                      </div>
                    </div>

                    {message && (
                      <div className="bg-[#F4F7FA] p-3 rounded-lg border border-[#E2E8F0] text-xs text-slate-700">
                        <span className="font-bold text-[#0F1E36] flex items-center gap-1 mb-0.5">
                          <MessageSquare className="w-3 h-3 text-[#162B4D]" />
                          Customer Note:
                        </span>
                        {message}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                    <a
                      href={`tel:${item.phoneNumber}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0F1E36] hover:bg-[#1E3A66] text-white text-xs font-semibold rounded-lg transition"
                    >
                      <Phone className="w-3 h-3 text-[#CBD5E1]" />
                      <span>Call Client</span>
                    </a>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5 text-[#134E6F]" />
                      Ready for inspection
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
