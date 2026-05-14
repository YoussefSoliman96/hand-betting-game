import { motion } from "framer-motion";

export default function CoffeeStats() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 1.2 }}
      className="mt-16 text-center"
    >
      <p className="text-sm text-gray-500 dark:text-slate-500">
        Fun fact: Developers consume an average of 4 cups of coffee per day ☕
      </p>
    </motion.div>
  );
}
