import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export default function SetupHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center mb-12"
    >
      <div className="flex items-center justify-center gap-3 mb-6">
        <Shield className="w-10 h-10 text-cyan-600 dark:text-cyan-400" />
        <h1 className="text-4xl md:text-5xl font-black">
          <span className="text-cyan-600 dark:text-cyan-400">Setup</span>
          <span className="text-gray-900 dark:text-white"> Guide</span>
        </h1>
      </div>
      <p className="text-xl text-gray-600 dark:text-slate-300 max-w-2xl mx-auto">
        Follow these steps to get Stack Guard up and running in minutes
      </p>
    </motion.div>
  );
}
