import { motion } from "framer-motion";
import { Button } from "@heroui/react";
import { CheckCircle, Shield } from "lucide-react";

export default function SetupSuccess() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
      className="text-center mt-12"
    >
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-2xl p-6">
        <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-green-800 dark:text-green-300 mb-2">
          You're All Set! 🎉
        </h3>
        <p className="text-green-700 dark:text-green-400 mb-4">
          Your app is ready to use! Firebase is completely optional - you can
          start building amazing features right now. Add authentication and
          database features later when you need them.
        </p>
        <div className="bg-green-100 dark:bg-green-800/30 rounded-lg p-3 mb-4">
          <p className="text-sm text-green-800 dark:text-green-200">
            💡 <strong>Pro tip:</strong> Your development server is already
            running at{" "}
            <code className="bg-green-200 dark:bg-green-700 px-1 rounded">
              localhost:3000
            </code>
          </p>
        </div>
        <Button
          as="a"
          href="/"
          color="success"
          variant="solid"
          size="lg"
          startContent={<Shield className="w-5 h-5" />}
        >
          Start Building
        </Button>
      </div>
    </motion.div>
  );
}
