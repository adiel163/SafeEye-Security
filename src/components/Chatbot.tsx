"use client";

import React, { useState, useRef, useEffect } from "react";
import { siteConfig } from "@/data/site";
import { MessageSquare, X, Send, Shield, ArrowRight, MessageCircle, ClipboardCheck } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  showSurveyCta?: boolean;
  showWhatsappCta?: boolean;
}

export const Chatbot: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! Welcome to SafeEye Security Benin City. We help homes, shops, and churches set up HD CCTV with smartphone live viewing and solar gate automation. How can we help you today?",
      showSurveyCta: false,
      showWhatsappCta: false,
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const quickInquiries = [
    { label: "📱 Watch on phone?", query: "Can I watch my cameras on my phone?" },
    { label: "⚡ Works when light is out?", query: "Does CCTV work when power / NEPA is out?" },
    { label: "🏢 How many cameras needed?", query: "How many cameras do I need for my property?" },
    { label: "🚪 Gate automation info", query: "Do you install motorized gate automation?" },
    { label: "💰 Pricing & Quotes", query: "How much is an installation?" },
    { label: "📍 Service areas in Benin", query: "Which areas in Benin City do you cover?" },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [messages, isOpen]);

  if (!mounted) return null;

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: "u-" + Date.now(),
      sender: "user",
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");

    // Instant automated response (under 200ms for realistic yet fast feel)
    setTimeout(() => {
      const lower = query.toLowerCase();

      let replyText = "";
      let showSurvey = false;
      let showWhatsApp = false;

      // Pricing inquiries
      if (
        lower.includes("price") ||
        lower.includes("cost") ||
        lower.includes("how much") ||
        lower.includes("rate") ||
        lower.includes("estimate") ||
        lower.includes("quote") ||
        lower.includes("naira") ||
        lower.includes("budget") ||
        lower.includes("4 cameras")
      ) {
        replyText =
          "We provide itemized, honest quotes strictly after an in-person physical site survey. Every compound in Benin City has unique perimeter wiring runs, fence heights, and power needs. Tap below to book an on-site survey or message our technician directly on WhatsApp.";
        showSurvey = true;
        showWhatsApp = true;
      }
      // Phone streaming
      else if (
        lower.includes("phone") ||
        lower.includes("mobile") ||
        lower.includes("app") ||
        lower.includes("watch") ||
        lower.includes("stream")
      ) {
        replyText =
          "Yes! All SafeEye installations include complete mobile app setup on your smartphone (iPhone & Android). You can watch live HD video, check past recordings, and receive motion alerts wherever you are.";
        showSurvey = true;
      }
      // Power / Light / NEPA / Inverter
      else if (
        lower.includes("night") ||
        lower.includes("light") ||
        lower.includes("dark") ||
        lower.includes("power") ||
        lower.includes("nepa") ||
        lower.includes("bedc") ||
        lower.includes("solar") ||
        lower.includes("inverter")
      ) {
        replyText =
          "Yes! Our camera systems are engineered specifically for Nigerian power realities. All cameras feature infrared night vision to record clearly in total darkness, and we wire them with full inverter/solar backup compatibility so recording never stops during power outages.";
        showSurvey = true;
      }
      // Gate automation
      else if (
        lower.includes("gate") ||
        lower.includes("automation") ||
        lower.includes("motor") ||
        lower.includes("sliding") ||
        lower.includes("remote")
      ) {
        replyText =
          "Yes! We install heavy-duty motorized sliding and swing compound gate systems equipped with long-range remote keyfobs (open from your car), safety anti-crush sensors, and dedicated solar/battery backup.";
        showSurvey = true;
        showWhatsApp = true;
      }
      // Camera count / Layout
      else if (
        lower.includes("how many") ||
        lower.includes("number of cameras") ||
        lower.includes("shop") ||
        lower.includes("church") ||
        lower.includes("home") ||
        lower.includes("compound")
      ) {
        replyText =
          "It depends on your building footprint, gate entrance, and blind spots. A standard home typically uses 4 cameras, while supermarkets and church compounds usually require 8 or more. Our technician checks all angles during the on-site survey.";
        showSurvey = true;
      }
      // Coverage / Location
      else if (
        lower.includes("area") ||
        lower.includes("where") ||
        lower.includes("location") ||
        lower.includes("benin") ||
        lower.includes("ikpoba") ||
        lower.includes("gra") ||
        lower.includes("cover")
      ) {
        replyText =
          "Our base is in Ikpoba Hill, and our technicians deploy across all of Benin City: GRA, Airport Road, Uselu, Ugbowo, Aduwawa, Upper Mission, Sapele Road, Ekenwan, and surrounding areas in Edo State.";
        showSurvey = true;
      }
      // Urgent / Emergency / Break-in
      else if (
        lower.includes("break-in") ||
        lower.includes("break in") ||
        lower.includes("stolen") ||
        lower.includes("robbed") ||
        lower.includes("emergency") ||
        lower.includes("urgent") ||
        lower.includes("talk to") ||
        lower.includes("human") ||
        lower.includes("whatsapp")
      ) {
        replyText =
          "For urgent security inquiries or to speak directly with Mr Ikponmwosa's technical team, please tap below to open WhatsApp directly.";
        showWhatsApp = true;
      }
      // General fallback
      else {
        replyText =
          "SafeEye Security provides licensed CCTV and automatic gate installations across Benin City. We provide physical on-site assessments with zero online guesswork. Would you like to request an inspection or chat with us on WhatsApp?";
        showSurvey = true;
        showWhatsApp = true;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: "b-" + Date.now(),
          sender: "bot",
          text: replyText,
          showSurveyCta: showSurvey,
          showWhatsappCta: showWhatsApp,
        },
      ]);
    }, 180);
  };

  const openSurvey = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-survey-modal"));
    }
  };

  return (
    <>
      {/* Floating Chat Launcher Button (Cleanly positioned bottom-right) */}
      <div 
        id="safeeye-chat-container"
        className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5 pointer-events-auto select-none"
      >
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open SafeEye Security customer inquiry assistant"
            className="hidden sm:flex items-center gap-2 bg-white text-slate-800 text-xs font-bold py-2.5 px-4 rounded-full border border-slate-300 shadow-lg cursor-pointer hover:bg-slate-50 transition-all active:scale-95"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>SafeEye Support</span>
          </button>
        )}

        <button
          id="safeeye-chat-toggle-btn"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close customer inquiry assistant" : "Open SafeEye Security assistant"}
          className="w-13 h-13 sm:w-14 sm:h-14 bg-orange-600 hover:bg-orange-700 text-white rounded-full flex items-center justify-center shadow-xl transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-orange-200 cursor-pointer border border-orange-700"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        </button>
      </div>

      {/* Floating Chat Window Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="SafeEye Customer Support Chat"
          className="fixed bottom-20 right-3 sm:bottom-24 sm:right-6 z-40 w-[calc(100vw-24px)] sm:w-96 max-h-[82vh] sm:max-h-[580px] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in pointer-events-auto"
        >
          {/* Authentic SafeEye Security Header */}
          <div className="bg-slate-900 text-white px-4 py-3.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-orange-600 flex items-center justify-center text-white shadow-xs">
                <Shield className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white leading-tight">SafeEye Support</h3>
                <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Typically replies instantly • Benin City</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs bg-slate-50/60 max-h-[380px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-slate-900 text-white rounded-br-none shadow-xs"
                      : "bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-xs"
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Contextual Action CTAs inside message */}
                  {(msg.showSurveyCta || msg.showWhatsappCta) && (
                    <div className="mt-3 pt-2 border-t border-slate-100 flex flex-col gap-2">
                      {msg.showSurveyCta && (
                        <button
                          type="button"
                          onClick={openSurvey}
                          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 text-xs transition cursor-pointer shadow-xs active:scale-98"
                        >
                          <ClipboardCheck className="w-3.5 h-3.5" />
                          <span>Request a Site Survey</span>
                          <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                        </button>
                      )}

                      {msg.showWhatsappCta && (
                        <a
                          href={siteConfig.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 text-xs transition cursor-pointer shadow-xs active:scale-98 text-center"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Chat on WhatsApp</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Clickable Quick Reply Buttons */}
          <div className="px-3.5 py-2.5 bg-white border-t border-slate-200">
            <p className="text-[10px] text-slate-500 mb-1.5 font-bold uppercase tracking-wider">
              Common Inquiries:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {quickInquiries.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSend(item.query)}
                  className="text-[11px] bg-slate-100 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-200 text-slate-700 px-2.5 py-1 rounded-md border border-slate-200 transition cursor-pointer text-left font-medium active:scale-95"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form with Autofocused Text Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              placeholder="Type your security question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              className="flex-1 bg-slate-50 border border-slate-300 text-slate-900 text-xs px-3.5 py-2.5 rounded-lg placeholder-slate-400 focus:bg-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 select-text"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="bg-orange-600 hover:bg-orange-700 text-white p-2.5 rounded-lg transition cursor-pointer shadow-xs active:scale-95 shrink-0 flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
