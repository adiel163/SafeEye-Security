"use client";

import React, { useState, useEffect } from "react";
import { SurveyModal } from "./SurveyModal";

export const SurveyModalManager: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-survey-modal", handleOpen);
    return () => window.removeEventListener("open-survey-modal", handleOpen);
  }, []);

  return <SurveyModal isOpen={isOpen} onClose={() => setIsOpen(false)} />;
};
