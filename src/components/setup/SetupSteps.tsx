"use client";

import { useState } from "react";
import SetupStepCard from "./SetupStepCard";
import { SETUP_STEPS } from "./constants";

export default function SetupSteps() {
  const [copiedSteps, setCopiedSteps] = useState<Record<string, boolean>>({});

  const copyToClipboard = (text: string, stepId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSteps((prev) => ({ ...prev, [stepId]: true }));
    setTimeout(() => {
      setCopiedSteps((prev) => ({ ...prev, [stepId]: false }));
    }, 2000);
  };

  return (
    <div className="space-y-8 mb-12">
      {SETUP_STEPS.map((step, index) => (
        <SetupStepCard
          key={step.id}
          step={step}
          index={index}
          copiedSteps={copiedSteps}
          onCopyCommand={copyToClipboard}
        />
      ))}
    </div>
  );
}
