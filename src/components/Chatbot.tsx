"use client";

import React, { useState, useRef, useEffect } from "react";
import { siteConfig } from "@/data/site";
import { MessageSquare, X, Send, Shield, AlertTriangle, ArrowRight, User } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  isEscalation?: boolean;
  isRefusal?: boolean;
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! Welcome to SafeEye Security Benin City. How can I assist you with your CCTV or gate automation needs today?",
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const testPrompts = [
    "Can I watch my cameras on my phone?",
    "Does it work at night?",
    "How many cameras do I need for a shop?",
    "Do you install gate automation?",
    "How much for 4 cameras?",
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (siteConfig.chatbaseBotId) {
      const script = document.createElement("script");
      script.src = "https://www.chatbase.co/embed.min.js";
      script.id = siteConfig.chatbaseBotId;
      script.defer = true;
      document.body.appendChild(script);

      return () => {
        const el = document.getElementById(siteConfig.chatbaseBotId);
        if (el) el.remove();
      };
    }
  }, []);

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

    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    // Rule-based responses strictly adhering to Never Rule and Card 35
    setTimeout(() => {
      const lower = query.toLowerCase();

      // Rule 1: Never give quotes/prices
      const isPriceQuery =
        lower.includes("price") ||
        lower.includes("cost") ||
        lower.includes("how much") ||
        lower.includes("rate") ||
        lower.includes("estimate") ||
        lower.includes("quote") ||
        lower.includes("naira") ||
        lower.includes("budget") ||
        lower.includes("4 cameras");

      // Rule 2: Escalation for break-ins or complaints
      const isEscalation =
        lower.includes("break-in") ||
        lower.includes("break in") ||
        lower.includes("broken into") ||
        lower.includes("stolen") ||
        lower.includes("robbed") ||
        lower.includes("robbery") ||
        lower.includes("thief") ||
        lower.includes("complaint") ||
        lower.includes("emergency");

      let botReply = "";
      let refusal = false;
      let escalation = false;

      if (isEscalation) {
        escalation = true;
        botReply =
          "I understand this is an urgent matter. We pass break-ins and complaints directly to Mr Ikponmwosa's engineering team. Please reply with your phone number and address in Benin City so we can contact you immediately.";
      } else if (isPriceQuery) {
        refusal = true;
        botReply =
          "We give itemized quotes only after an in-person physical site survey. Every property in Benin City has unique wiring paths and mounting points. Please tap 'Request a Site Survey' below to schedule an assessment.";
      } else if (
        lower.includes("phone") ||
        lower.includes("mobile") ||
        lower.includes("app") ||
        lower.includes("watch")
      ) {
        botReply = "Yes. Most of our customers do. We set it up so you can watch live video and recordings from your phone anywhere.";
      } else if (
        lower.includes("night") ||
        lower.includes("light") ||
        lower.includes("dark") ||
        lower.includes("power") ||
        lower.includes("nepa")
      ) {
        botReply =
          "Yes. All cameras have infrared and night vision. During the on-site survey we check your lighting conditions and recommend solar or inverter backup integration.";
      } else if (
        lower.includes("how many") ||
        lower.includes("number of cameras") ||
        lower.includes("shop") ||
        lower.includes("church") ||
        lower.includes("compound")
      ) {
        botReply =
          "It depends on your building layout, gate position, and compound blind spots. We evaluate this during the site survey.";
      } else if (
        lower.includes("gate") ||
        lower.includes("automation") ||
        lower.includes("motor") ||
        lower.includes("sliding")
      ) {
        botReply =
          "Yes, gate automation is our newest service. Request a site survey and our technician will inspect your gate mechanism and power requirements.";
      } else {
        botReply =
          "SafeEye Security evaluates specific installation requirements on-site in Benin City. Please tap 'Request a Site Survey' to schedule an in-person assessment.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: "b-" + Date.now(),
          sender: "bot",
          text: botReply,
          isRefusal: refusal,
          isEscalation: escalation,
        },
      ]);
    }, 350);
  };

  const openSurvey = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-survey-modal"));
    }
  };

  return (
    <>
      {/* Floating Chat Launcher Button */}
      <div 
        id="safeeye-chat-container"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 pointer-events-auto select-none"
      >
        {!isOpen && (
          <div
            onClick={() => setIsOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setIsOpen(true);
            }}
            aria-label="Click to open SafeEye security assistant chat"
            className="hidden sm:flex items-center gap-2 bg-white text-slate-800 text-xs font-bold py-2 px-3.5 rounded-full border border-slate-200 shadow-lg cursor-pointer hover:bg-slate-50 transition active:scale-95"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Chat with SafeEye</span>
          </div>
        )}

        <button
          id="safeeye-chat-toggle-btn"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close security assistant chat" : "Open SafeEye security assistant chat"}
          className="w-14 h-14 bg-orange-600 hover:bg-orange-700 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-orange-200 cursor-pointer border border-orange-700"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        </button>
      </div>

      {/* Clean Corporate Light Chat Window Panel */}
      {isOpen && (
        <div
          role="region"
          aria-label="SafeEye Virtual Assistant"
          className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-32px)] sm:w-96 max-h-[580px] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in pointer-events-auto"
        >
          {/* Header */}
          <div className="bg-slate-900 text-white px-4 py-3.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-white shadow-xs">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">SafeEye Assistant</h3>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Benin City Support
                </span>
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
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-slate-900 text-white rounded-br-none shadow-xs"
                      : "bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-xs"
                  }`}
                >
                  {msg.isRefusal && (
                    <div className="flex items-center gap-1 text-orange-600 font-bold mb-1">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      <span>Never Rule: Survey First</span>
                    </div>
                  )}
                  {msg.isEscalation && (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1 text-amber-700 font-bold mb-1">
                        <User className="w-3.5 h-3.5 shrink-0" />
                        <span>Direct Escalation</span>
                      </div>
                      <p>{msg.text}</p>
                      <a
                        href={siteConfig.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2 px-3 rounded-md flex items-center justify-center gap-1.5 text-[11px] transition cursor-pointer shadow-xs active:scale-98"
                      >
                        <span>Chat on WhatsApp Directly</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                  {!msg.isEscalation && <p>{msg.text}</p>}

                  {(msg.isRefusal || msg.text.includes("Request a Site Survey")) && (
                    <button
                      type="button"
                      onClick={openSurvey}
                      className="mt-2.5 w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-3 rounded-md flex items-center justify-center gap-1.5 text-[11px] transition cursor-pointer shadow-xs active:scale-98"
                    >
                      <span>Request a Site Survey</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick FAQ Test Prompts */}
          <div className="px-3 py-2.5 bg-white border-t border-slate-200">
            <p className="text-[10px] text-slate-500 mb-1.5 font-bold uppercase tracking-wider">Quick questions:</p>
            <div className="flex flex-wrap gap-1.5">
              {testPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-md border border-slate-200 transition cursor-pointer text-left font-medium active:scale-95"
                >
                  {prompt}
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
              placeholder="Ask a question about CCTV or gate automation..."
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
