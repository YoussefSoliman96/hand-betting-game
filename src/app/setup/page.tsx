"use client";

import SetupHeader from "@root/components/setup/SetupHeader";
import SetupSteps from "@root/components/setup/SetupSteps";
import EnvironmentVariables from "@root/components/setup/EnvironmentVariables";
import QuickHelp from "@root/components/setup/QuickHelp";
import SetupSuccess from "@root/components/setup/SetupSuccess";

export default function SetupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <SetupHeader />
          <SetupSteps />
          <EnvironmentVariables />
          <QuickHelp />
          <SetupSuccess />
        </div>
      </div>
    </div>
  );
}
