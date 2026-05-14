import { motion } from "framer-motion";
import { Coffee } from "lucide-react";

const BREAK_TIPS = [
  {
    emoji: "⏰",
    title: "5-15 Minutes",
    description: "Perfect break length",
  },
  {
    emoji: "🧘‍♂️",
    title: "Stretch & Breathe",
    description: "Reset your posture",
  },
  {
    emoji: "💡",
    title: "Fresh Perspective",
    description: "Solutions often come during breaks",
  },
];

export default function CoffeeBreakTimer() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.7 }}
      className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm border border-amber-200 dark:border-amber-800 rounded-3xl p-8 mb-12 shadow-xl"
    >
      <div className="flex items-center justify-center gap-4 mb-6">
        <Coffee className="w-6 h-6 text-amber-600 dark:text-amber-400" />
        <h2 className="text-2xl font-bold">Perfect Coffee Break</h2>
        <Coffee className="w-6 h-6 text-amber-600 dark:text-amber-400" />
      </div>

      <div className="grid md:grid-cols-3 gap-6 text-center">
        {BREAK_TIPS.map((tip, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-amber-50 dark:bg-amber-900/30 rounded-2xl"
          >
            <div className="text-3xl mb-2">{tip.emoji}</div>
            <h3 className="font-semibold text-amber-800 dark:text-amber-200">
              {tip.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              {tip.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
