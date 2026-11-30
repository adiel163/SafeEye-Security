"use client";

import React, { useEffect } from "react";
import Script from "next/script";

// ==========================================
// PASTE CHATBASE EMBED SCRIPT / BOT ID HERE
// ==========================================
// Enter your Chatbase Chatbot ID here or configure NEXT_PUBLIC_CHATBASE_BOT_ID in your environment variables.
const CHATBASE_BOT_ID = process.env.NEXT_PUBLIC_CHATBASE_BOT_ID || "YOUR_CHATBASE_BOT_ID";

declare global {
  interface Window {
    embeddedChatbotConfig?: {
      chatbotId: string;
      domain: string;
    };
  }
}

export const Chatbot: React.FC = () => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.embeddedChatbotConfig = {
        chatbotId: CHATBASE_BOT_ID,
        domain: "www.chatbase.co",
      };
    }
  }, []);

  return (
    <>
      {/* 
        =======================================================
        OFFICIAL CHATBASE FLOATING CHAT WIDGET
        =======================================================
        // PASTE CHATBASE EMBED SCRIPT HERE
      */}
      <Script
        id="chatbase-config"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.embeddedChatbotConfig = {
              chatbotId: "${CHATBASE_BOT_ID}",
              domain: "www.chatbase.co"
            };
          `,
        }}
      />
      <Script
        id="chatbase-embed"
        src="https://www.chatbase.co/embed.min.js"
        strategy="afterInteractive"
        defer
      />
    </>
  );
};
