"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useImperativeHandle, forwardRef } from "react";

const COFFEE_QUOTES = [
  "Code is like coffee - it's better when it's fresh and strong ☕",
  "Debugging is like being a detective in a crime movie where you're also the murderer 🔍",
  "A good developer is like a good coffee - they make everything better ✨",
  "Take breaks. Your code will thank you later 🙏",
  "Coffee: because adulting is hard and coding is harder ☕",
  "The best code is written with a full cup and an empty mind 🧘‍♂️",
];

export interface CoffeeQuotesRef {
  getNewQuote: () => void;
}

const CoffeeQuotes = forwardRef<CoffeeQuotesRef>((props, ref) => {
  const [currentQuote, setCurrentQuote] = useState(0);

  const getRandomQuote = () => {
    let newQuote;
    do {
      newQuote = Math.floor(Math.random() * COFFEE_QUOTES.length);
    } while (newQuote === currentQuote && COFFEE_QUOTES.length > 1);
    setCurrentQuote(newQuote);
  };

  useImperativeHandle(ref, () => ({
    getNewQuote: getRandomQuote,
  }));

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % COFFEE_QUOTES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="mb-12 h-16 flex items-center justify-center"
    >
      <motion.p
        key={currentQuote}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="text-lg text-amber-700 dark:text-amber-300 font-medium italic max-w-3xl"
      >
        {COFFEE_QUOTES[currentQuote]}
      </motion.p>
    </motion.div>
  );
});

CoffeeQuotes.displayName = "CoffeeQuotes";

export default CoffeeQuotes;
