import { motion } from "framer-motion";
import { Card, CardBody, Code } from "@heroui/react";
import { Terminal, FileText } from "lucide-react";

export default function QuickHelp() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="grid md:grid-cols-2 gap-6"
    >
      <Card className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm border border-gray-200 dark:border-slate-700">
        <CardBody className="p-6 text-center">
          <Terminal className="w-8 h-8 text-green-500 mx-auto mb-3" />
          <h3 className="font-bold mb-2">Auto Setup Script</h3>
          <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
            Run automated setup script in your terminal
          </p>
          <div className="space-y-2">
            <Code className="block w-full p-2 bg-gray-900 dark:bg-slate-950 text-green-400 rounded text-xs">
              ./setup.ps1
            </Code>
            <p className="text-xs text-gray-500">Windows PowerShell</p>
            <Code className="block w-full p-2 bg-gray-900 dark:bg-slate-950 text-green-400 rounded text-xs">
              ./setup.sh
            </Code>
            <p className="text-xs text-gray-500">Mac/Linux</p>
          </div>
        </CardBody>
      </Card>

      <Card className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm border border-gray-200 dark:border-slate-700">
        <CardBody className="p-6 text-center">
          <FileText className="w-8 h-8 text-blue-500 mx-auto mb-3" />
          <h3 className="font-bold mb-2">Documentation Files</h3>
          <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
            Check these files in your project folder
          </p>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-slate-700/50 rounded">
              <Code>SETUP.md</Code>
              <span className="text-gray-500">Detailed guide</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-slate-700/50 rounded">
              <Code>GETTING_STARTED.md</Code>
              <span className="text-gray-500">Quick reference</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-slate-700/50 rounded">
              <Code>.env.local.example</Code>
              <span className="text-gray-500">Environment template</span>
            </div>
          </div>
        </CardBody>
      </Card>
    </motion.div>
  );
}
