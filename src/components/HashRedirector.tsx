"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Redirects legacy home-page hash links (#packages, #how-it-works)
 * to the dedicated /packages route cleanly.
 */
export const HashRedirector: React.FC = () => {
  const router = useRouter();

  useEffect(() => {
    const redirectHash = () => {
      const hash = window.location.hash;
      if (hash === "#packages") {
        router.replace("/packages");
      } else if (hash === "#how-it-works") {
        router.replace("/packages#how-it-works");
      }
    };

    redirectHash();
    window.addEventListener("hashchange", redirectHash);
    return () => window.removeEventListener("hashchange", redirectHash);
  }, [router]);

  return null;
};
