"use client";

import React, { useEffect } from "react";
import Script from "next/script";

// ==========================================
// OFFICIAL CHATBASE AGENT CONFIGURATION
// ==========================================
const CHATBASE_BOT_ID = process.env.NEXT_PUBLIC_CHATBASE_BOT_ID || "h2OqKpna8ww9rY-jub6zt";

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
      {/* Official Chatbase Floating Chat Widget */}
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
