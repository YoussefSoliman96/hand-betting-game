import { motion } from "framer-motion";

export default function CoffeeAnimation() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="mb-12"
    >
      <div className="relative inline-block">
        {/* Coffee Cup */}
        <motion.div
          animate={{
            rotate: [0, 2, -2, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-8xl md:text-9xl"
        >
          ☕
        </motion.div>

        {/* Steam Animation */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-60"
            style={{
              left: `${45 + i * 8}%`,
              top: "-20px",
            }}
            animate={{
              y: [-10, -40],
              opacity: [0.6, 0],
              scale: [1, 1.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeOut",
            }}
          >
            💨
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
