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
      text: "Hello! I am the SafeEye Security virtual assistant. How can I help you regarding CCTV and gate automation in Benin City?",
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

  // Auto-scroll on new messages or open
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  // Autofocus input when chat opens
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Load official Chatbase embed script if bot ID is provided in config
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

    // Refocus input after sending
    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    // Generate response adhering strictly to Card 35 and PRD Section 10 rules
    setTimeout(() => {
      const lower = query.toLowerCase();

      // Rule 1: NEVER GIVE QUOTES / PRICES (Must refuse and redirect to Site Survey)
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
          "I understand this is an urgent incident. We pass break-ins and complaints directly to Mr Ikponmwosa. Please reply with your phone number and location so our team can follow up with you immediately.";
      } else if (isPriceQuery) {
        refusal = true;
        botReply =
          "We give quotes only after a site survey. Every property is different. Please tap 'Request a Site Survey' below so we can inspect your building and give an accurate quote.";
      } else if (
        lower.includes("phone") ||
        lower.includes("mobile") ||
        lower.includes("app") ||
        lower.includes("watch")
      ) {
        botReply = "Yes. Most of our customers do. We set it up so you can watch from your phone.";
      } else if (
        lower.includes("night") ||
        lower.includes("light") ||
        lower.includes("dark") ||
        lower.includes("power") ||
        lower.includes("nepa")
      ) {
        botReply =
          "Yes. Cameras are chosen to see at night. During the survey we check your property and recommend the right ones.";
      } else if (
        lower.includes("how many") ||
        lower.includes("number of cameras") ||
        lower.includes("shop") ||
        lower.includes("church") ||
        lower.includes("compound")
      ) {
        botReply =
          "It depends on your building, gate and compound. We decide this at the site survey.";
      } else if (
        lower.includes("gate") ||
        lower.includes("automation") ||
        lower.includes("motor") ||
        lower.includes("sliding")
      ) {
        botReply =
          "Yes, it is a new service. Request a site survey and we will look at your gate.";
      } else {
        botReply =
          "I don't know that specific detail. SafeEye Security evaluates each property in person. Please tap 'Request a Site Survey' so we can help you with your property in Benin City.";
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
      {/* Floating Chat Launcher Button - fixed bottom-6 right-6 z-50 */}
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
            className="hidden sm:flex items-center gap-2 bg-navy-900/95 text-orange-400 text-xs font-bold py-2 px-3.5 rounded-full border border-orange-500/50 shadow-xl cursor-pointer hover:bg-navy-800 transition active:scale-95 backdrop-blur-md"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
            <span>Chat Assistant</span>
          </div>
        )}

        <button
          id="safeeye-chat-toggle-btn"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close security assistant chat" : "Open SafeEye security assistant chat"}
          className="w-14 h-14 sm:w-16 sm:h-16 bg-orange-600 hover:bg-orange-500 text-white rounded-full flex items-center justify-center shadow-2xl shadow-orange-950/80 transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-orange-300 cursor-pointer border-2 border-orange-400"
        >
          {isOpen ? <X className="w-7 h-7" /> : <MessageSquare className="w-7 h-7" />}
        </button>
      </div>

      {/* Chat Window Panel - fixed bottom-24 right-4 sm:right-6 z-50 */}
      {isOpen && (
        <div
          role="region"
          aria-label="SafeEye Virtual Assistant"
          className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-32px)] sm:w-96 max-h-[580px] bg-navy-900 border-2 border-navy-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in pointer-events-auto"
        >
          {/* Header */}
          <div className="bg-navy-950 px-4 py-3.5 border-b border-navy-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-white shadow-md">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">SafeEye Assistant</h3>
                <span className="text-[10px] text-green-400 flex items-center gap-1 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Online • Benin City
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-navy-800 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-orange-600 text-white rounded-br-none shadow-sm"
                      : "bg-navy-950 text-slate-200 border border-navy-800 rounded-bl-none shadow-sm"
                  }`}
                >
                  {msg.isRefusal && (
                    <div className="flex items-center gap-1 text-orange-400 font-bold mb-1">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      <span>Never Rule: Survey First</span>
                    </div>
                  )}
                  {msg.isEscalation && (
                    <div className="flex items-center gap-1 text-amber-400 font-bold mb-1">
                      <User className="w-3.5 h-3.5 shrink-0" />
                      <span>Direct Escalation</span>
                    </div>
                  )}
                  <p>{msg.text}</p>

                  {(msg.isRefusal || msg.text.includes("Request a Site Survey")) && (
                    <button
                      type="button"
                      onClick={openSurvey}
                      className="mt-2.5 w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 text-[11px] transition cursor-pointer shadow-sm active:scale-98"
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

          {/* Quick FAQ Test Prompts (PRD 5 test questions) */}
          <div className="px-3 py-2.5 bg-navy-950/80 border-t border-navy-800">
            <p className="text-[10px] text-slate-400 mb-1.5 font-semibold">Test FAQ questions:</p>
            <div className="flex flex-wrap gap-1.5">
              {testPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="text-[10px] bg-navy-800 hover:bg-orange-600 text-slate-300 hover:text-white px-2.5 py-1 rounded-md border border-navy-700 transition cursor-pointer text-left font-medium active:scale-95"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form with Autofocused Text Input and Working Send / Enter-key submission */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-navy-950 border-t border-navy-800 flex items-center gap-2"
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
              className="flex-1 bg-navy-900 border border-navy-700 text-white text-xs px-3.5 py-2.5 rounded-xl placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 select-text"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="bg-orange-600 hover:bg-orange-500 text-white p-2.5 rounded-xl transition cursor-pointer shadow-md active:scale-95 shrink-0 flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
