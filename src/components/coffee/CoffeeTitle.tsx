import { motion } from "framer-motion";

export default function CoffeeTitle() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="mb-8"
    >
      <h1 className="text-4xl md:text-6xl font-black mb-4">
        <span className="text-amber-600 dark:text-amber-400">Coffee</span>
        <span className="text-gray-900 dark:text-white"> Break</span>
      </h1>
      <p className="text-xl text-gray-600 dark:text-slate-300 max-w-2xl mx-auto">
        Take a moment to recharge. Great code comes from rested minds.
      </p>
    </motion.div>
  );
}
