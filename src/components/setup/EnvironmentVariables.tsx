import { motion } from "framer-motion";
import { Card, CardBody, Code, Chip } from "@heroui/react";
import { ENV_VARS } from "./constants";

export default function EnvironmentVariables() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="mb-12"
    >
      <Card className="bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 border-cyan-500/20">
        <CardBody className="p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            🔑 Required Environment Variables
          </h2>
          <div className="grid gap-3">
            {ENV_VARS.map((envVar) => (
              <div
                key={envVar.name}
                className="flex items-center justify-between p-3 bg-white/50 dark:bg-slate-800/50 rounded-lg"
              >
                <div>
                  <Code className="text-sm font-mono">{envVar.name}</Code>
                  <p className="text-xs text-gray-600 dark:text-slate-400 mt-1">
                    {envVar.description}
                  </p>
                </div>
                <Chip
                  size="sm"
                  color={envVar.required ? "danger" : "default"}
                  variant="flat"
                >
                  {envVar.required ? "Required" : "Optional"}
                </Chip>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </motion.div>
  );
}
