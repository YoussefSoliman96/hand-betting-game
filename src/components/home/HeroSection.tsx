import { motion } from "framer-motion";
import { Button } from "@heroui/react";
import { Shield, Code2, Coffee } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="mb-16"
    >
      <div className="flex items-center justify-center gap-3 mb-8">
        <Shield className="w-12 h-12 text-cyan-600 dark:text-cyan-400" />
        <h1 className="text-5xl md:text-6xl font-black">
          <span className="text-cyan-600 dark:text-cyan-400">Stack</span>
          <span className="text-gray-900 dark:text-white">Guard</span>
        </h1>
      </div>

      <p className="text-xl text-gray-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
        Your project is ready! Start building amazing features with this
        production-ready foundation.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          as={Link}
          href="/setup"
          size="lg"
          className="bg-gradient-to-r from-cyan-600 to-blue-700 dark:from-cyan-500 dark:to-blue-600 text-white font-bold px-8 py-6 h-auto rounded-2xl shadow-2xl hover:shadow-cyan-500/25 hover:scale-105 transition-all duration-300"
          startContent={<Code2 className="w-5 h-5" />}
        >
          Start Coding
        </Button>
        <Button
          as={Link}
          href="/coffee"
          size="lg"
          variant="bordered"
          className="border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-300 font-semibold px-8 py-6 h-auto rounded-2xl hover:border-cyan-500 dark:hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300"
          startContent={<Coffee className="w-5 h-5" />}
        >
          Grab Coffee First
        </Button>
      </div>
    </motion.div>
  );
}
