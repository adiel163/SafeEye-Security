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
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6 bg-white p-6 rounded-xl border">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition border border-slate-200"
              title="Back to Landing Page"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                <Shield className="w-6 h-6 text-orange-600" />
                SafeEye Survey Enquiries
              </h1>
              <p className="text-xs text-slate-500">
                Incoming site assessment requests for Benin City & Ikpoba Hill
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchSurveys}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-slate-50 text-xs font-semibold rounded-lg border border-slate-300 transition cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <Link
              href="/"
              className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-lg transition"
            >
              View Landing Page
            </Link>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-xs">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total Received</p>
            <p className="text-3xl font-black text-slate-900 mt-1">{surveys.length}</p>
          </div>
          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-xs">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Current Status</p>
            <p className="text-xl font-black text-orange-600 mt-1">Pending Visits</p>
          </div>
          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-xs">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Pricing Policy</p>
            <p className="text-sm font-bold text-slate-800 mt-1">Quotes given after site survey only</p>
          </div>
        </div>

        {/* Survey Cards */}
        {loading ? (
          <div className="text-center py-16 text-slate-500 text-sm">Loading survey requests...</div>
        ) : surveys.length === 0 ? (
          <div className="text-center py-16 bg-white border border-slate-200 rounded-xl p-8">
            <p className="text-slate-800 font-bold">No survey requests submitted yet.</p>
            <p className="text-xs text-slate-500 mt-1">
              Submit one using the "Request a Site Survey" button on the home page.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {surveys.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 space-y-4 shadow-xs transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold bg-slate-100 text-orange-700 px-2.5 py-1 rounded border border-slate-200">
                      {item.referenceNumber}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1.5">{item.fullName}</h3>
                  </div>
                  <span className="text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-full">
                    {item.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    <span>{item.phoneNumber}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    <span>{item.propertyType}</span>
                  </div>
                  <div className="flex items-center gap-1.5 col-span-2">
                    <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 col-span-2 text-slate-400">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>{new Date(item.createdAt).toLocaleString()}</span>
                  </div>
                </div>

                {item.notes && (
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs text-slate-700">
                    <span className="font-bold text-slate-900">Notes: </span>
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
