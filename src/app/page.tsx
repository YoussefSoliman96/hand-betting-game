"use client";

import HeroSection from "@root/components/home/HeroSection";
import FeatureCards from "@root/components/home/FeatureCards";
import NextStepsSection from "@root/components/home/NextStepsSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 text-gray-900 dark:text-white">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <HeroSection />
          <FeatureCards />
          <NextStepsSection />
        </div>
      </div>
    </div>
  );
}
