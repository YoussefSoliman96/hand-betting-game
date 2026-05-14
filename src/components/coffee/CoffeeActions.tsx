import { motion } from "framer-motion";
import { Button } from "@heroui/react";
import { Heart, Code } from "lucide-react";
import Link from "next/link";

interface CoffeeActionsProps {
  onNewQuote: () => void;
}

export default function CoffeeActions({ onNewQuote }: CoffeeActionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.9 }}
      className="flex flex-col sm:flex-row gap-4 justify-center"
    >
      <Button
        as={Link}
        href="/setup"
        size="lg"
        className="bg-gradient-to-r from-amber-600 to-orange-700 dark:from-amber-500 dark:to-orange-600 text-white font-bold px-8 py-6 h-auto rounded-2xl shadow-2xl hover:shadow-amber-500/25 hover:scale-105 transition-all duration-300"
        startContent={<Code className="w-5 h-5" />}
      >
        Ready to Code
      </Button>
      <Button
        size="lg"
        variant="bordered"
        className="border-amber-300 dark:border-amber-600 text-amber-700 dark:text-amber-300 font-semibold px-8 py-6 h-auto rounded-2xl hover:border-amber-500 dark:hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 transition-all duration-300"
        startContent={<Heart className="w-5 h-5" />}
        onClick={onNewQuote}
      >
        Another Coffee Quote
      </Button>
    </motion.div>
  );
}
