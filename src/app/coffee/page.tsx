"use client";

import { useRef } from "react";
import FloatingCoffeeBeans from "@root/components/coffee/FloatingCoffeeBeans";
import CoffeeAnimation from "@root/components/coffee/CoffeeAnimation";
import CoffeeTitle from "@root/components/coffee/CoffeeTitle";
import CoffeeQuotes, {
  CoffeeQuotesRef,
} from "@root/components/coffee/CoffeeQuotes";
import CoffeeBreakTimer from "@root/components/coffee/CoffeeBreakTimer";
import CoffeeActions from "@root/components/coffee/CoffeeActions";
import CoffeeStats from "@root/components/coffee/CoffeeStats";

export default function CoffeePage() {
  const coffeeQuotesRef = useRef<CoffeeQuotesRef>(null);

  const handleNewQuote = () => {
    coffeeQuotesRef.current?.getNewQuote();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 dark:from-amber-950 dark:via-orange-950 dark:to-yellow-950 text-gray-900 dark:text-white overflow-hidden">
      <FloatingCoffeeBeans />

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <CoffeeAnimation />
          <CoffeeTitle />
          <CoffeeQuotes ref={coffeeQuotesRef} />
          <CoffeeBreakTimer />
          <CoffeeActions onNewQuote={handleNewQuote} />
          <CoffeeStats />
        </div>
      </div>
    </div>
  );
}
