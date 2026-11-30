"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Shield, ArrowLeft, Phone, MapPin, Building, Calendar, RefreshCw } from "lucide-react";

interface SurveySubmission {
  id: string;
  referenceNumber: string;
  fullName: string;
  phoneNumber: string;
  propertyType: "Home" | "Shop" | "Church" | "Other";
  location: string;
  notes?: string;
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
    <div className="min-h-screen bg-navy-950 text-slate-100 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-navy-800 pb-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 bg-navy-900 hover:bg-navy-800 text-slate-300 rounded-lg transition border border-navy-700"
              title="Back to Landing Page"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-black text-white flex items-center gap-2">
                <Shield className="w-6 h-6 text-orange-500" />
                SafeEye Survey Enquiries
              </h1>
              <p className="text-xs text-slate-400">
                Incoming site assessment requests for Benin City & Ikpoba Hill
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchSurveys}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-navy-800 hover:bg-navy-700 text-xs font-semibold rounded-lg border border-navy-700 transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <Link
              href="/"
              className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold rounded-lg transition"
            >
              View Landing Page
            </Link>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-navy-900 border border-navy-800 p-4 rounded-xl">
            <p className="text-xs text-slate-400 font-medium">Total Received</p>
            <p className="text-2xl font-black text-white mt-1">{surveys.length}</p>
          </div>
          <div className="bg-navy-900 border border-navy-800 p-4 rounded-xl">
            <p className="text-xs text-slate-400 font-medium">Status</p>
            <p className="text-2xl font-black text-orange-400 mt-1">Pending Visits</p>
          </div>
          <div className="bg-navy-900 border border-navy-800 p-4 rounded-xl">
            <p className="text-xs text-slate-400 font-medium">Pricing Rule</p>
            <p className="text-sm font-bold text-slate-200 mt-1">Quotes given after site survey only</p>
          </div>
        </div>

        {/* Survey Cards */}
        {loading ? (
          <div className="text-center py-16 text-slate-400 text-sm">Loading survey requests...</div>
        ) : surveys.length === 0 ? (
          <div className="text-center py-16 bg-navy-900 border border-navy-800 rounded-2xl p-8">
            <p className="text-slate-300 font-bold">No survey requests submitted yet.</p>
            <p className="text-xs text-slate-500 mt-1">
              Submit one using the "Request a Site Survey" button on the home page!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {surveys.map((item) => (
              <div
                key={item.id}
                className="bg-navy-900 border border-navy-800 hover:border-navy-700 rounded-xl p-5 space-y-4 shadow-md transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold bg-navy-800 text-orange-400 px-2 py-0.5 rounded border border-navy-700">
                      {item.referenceNumber}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1.5">{item.fullName}</h3>
                  </div>
                  <span className="text-xs font-semibold bg-amber-950/60 text-amber-300 border border-amber-800/60 px-2.5 py-1 rounded-full">
                    {item.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 pt-1">
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span>{item.phoneNumber}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span>{item.propertyType}</span>
                  </div>
                  <div className="flex items-center gap-1.5 col-span-2">
                    <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 col-span-2 text-slate-500">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>{new Date(item.createdAt).toLocaleString()}</span>
                  </div>
                </div>

                {item.notes && (
                  <div className="bg-navy-950 p-2.5 rounded-lg border border-navy-800 text-xs text-slate-400">
                    <span className="text-slate-300 font-semibold">Notes: </span>
                    {item.notes}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
