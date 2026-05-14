import { motion } from "framer-motion";
import { Card, CardBody, Chip, Code, Button } from "@heroui/react";
import { CheckCircle, Copy, ExternalLink } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface SetupStep {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  commands?: string[];
  isExternal?: boolean;
}

interface SetupStepCardProps {
  step: SetupStep;
  index: number;
  copiedSteps: Record<string, boolean>;
  onCopyCommand: (command: string, stepId: string) => void;
}

export default function SetupStepCard({
  step,
  index,
  copiedSteps,
  onCopyCommand,
}: SetupStepCardProps) {
  const IconComponent = step.icon;

  const renderStepContent = () => {
    if (step.id === "pnpm") {
      return (
        <div className="space-y-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
              Why pnpm?
            </h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-slate-400">
              <li>• Faster installs than npm/yarn</li>
              <li>• Saves disk space with shared dependencies</li>
              <li>• Better security and dependency management</li>
            </ul>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border border-yellow-200 dark:border-yellow-800">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              <strong>Already have npm/yarn?</strong> You can also use:
            </p>
            <div className="mt-2 space-y-1">
              <Code className="block text-xs">npm install</Code>
              <Code className="block text-xs">yarn install</Code>
            </div>
          </div>
        </div>
      );
    }

    if (step.id === "firebase") {
      return (
        <div className="space-y-4">
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
            <h4 className="font-semibold mb-2 text-green-900 dark:text-green-100">
              ✅ Optional Feature
            </h4>
            <p className="text-sm text-green-800 dark:text-green-200 mb-3">
              Your app works perfectly without Firebase! Only set this up if you
              need:
            </p>
            <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
              <li>• User authentication and login</li>
              <li>• Real-time database (Firestore)</li>
              <li>• File storage and uploads</li>
              <li>• Push notifications</li>
            </ul>
          </div>
          <div className="bg-gray-50 dark:bg-slate-700/50 rounded-lg p-4">
            <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
              Firebase Console Setup:
            </h4>
            <ol className="space-y-2 text-sm text-gray-600 dark:text-slate-400">
              <li>
                1. Go to{" "}
                <a
                  href="https://console.firebase.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-600 dark:text-cyan-400 hover:underline"
                >
                  Firebase Console
                </a>
              </li>
              <li>2. Create new project → Enable Auth & Firestore</li>
              <li>3. Add web app → Copy configuration</li>
              <li>4. Generate service account key (optional)</li>
            </ol>
          </div>
          <Button
            as="a"
            href="https://console.firebase.google.com"
            target="_blank"
            rel="noopener noreferrer"
            color="primary"
            variant="flat"
            startContent={<ExternalLink className="w-4 h-4" />}
          >
            Open Firebase Console
          </Button>
        </div>
      );
    }

    if (step.id === "deploy") {
      return (
        <div className="space-y-4">
          <div className="bg-gray-50 dark:bg-slate-700/50 rounded-lg p-4">
            <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
              Vercel Deployment Steps:
            </h4>
            <ol className="space-y-2 text-sm text-gray-600 dark:text-slate-400">
              <li>1. Push your code to GitHub</li>
              <li>
                2. Go to{" "}
                <a
                  href="https://vercel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-600 dark:text-cyan-400 hover:underline"
                >
                  Vercel
                </a>{" "}
                → Import your GitHub repo
              </li>
              <li>3. Add environment variables (only if using Firebase)</li>
              <li>4. Deploy automatically</li>
              <li>
                5. Update Firebase Auth domains with your Vercel URL (if using
                Firebase)
              </li>
            </ol>
          </div>
          <div className="flex gap-2">
            <Button
              as="a"
              href="https://vercel.com/new"
              target="_blank"
              rel="noopener noreferrer"
              color="primary"
              variant="flat"
              startContent={<ExternalLink className="w-4 h-4" />}
            >
              Deploy on Vercel
            </Button>
            <Button
              as="a"
              href="https://vercel.com/docs/concepts/projects/environment-variables"
              target="_blank"
              rel="noopener noreferrer"
              color="default"
              variant="flat"
              size="sm"
              startContent={<ExternalLink className="w-4 h-4" />}
            >
              Env Vars Guide
            </Button>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
            <h4 className="font-semibold mb-2 text-blue-900 dark:text-blue-100">
              🔐 Route Protection Setup
            </h4>
            <p className="text-sm text-blue-800 dark:text-blue-200 mb-3">
              By default, all routes are public. To protect specific routes
              (requires Firebase Auth):
            </p>
            <ol className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
              <li>
                1. Open{" "}
                <code className="bg-blue-100 dark:bg-blue-800 px-1 rounded">
                  src/middleware.ts
                </code>
              </li>
              <li>
                2. Add your routes:{" "}
                <code className="bg-blue-100 dark:bg-blue-800 px-1 rounded">
                  ["/workspace", "/admin"]
                </code>
              </li>
              <li>3. Restart dev server to apply changes</li>
            </ol>
          </div>
        </div>
      );
    }

    if (step.commands) {
      return (
        <div className="space-y-3">
          {step.commands.map((command, cmdIndex) => (
            <div key={cmdIndex} className="relative">
              <Code className="block w-full p-3 bg-gray-900 dark:bg-slate-950 text-green-400 rounded-lg font-mono text-sm overflow-x-auto">
                {command}
              </Code>
              <Button
                size="sm"
                isIconOnly
                variant="flat"
                className="absolute top-2 right-2"
                onPress={() => onCopyCommand(command, `${step.id}-${cmdIndex}`)}
              >
                {copiedSteps[`${step.id}-${cmdIndex}`] ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
          ))}
        </div>
      );
    }

    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm border border-gray-200 dark:border-slate-700 shadow-lg">
        <CardBody className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center w-12 h-12 bg-cyan-100 dark:bg-cyan-900/50 rounded-xl">
                <IconComponent className="w-6 h-6" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {index + 1}. {step.title}
                </h3>
                <Chip
                  size="sm"
                  variant="flat"
                  color={step.id === "firebase" ? "success" : "primary"}
                >
                  {step.id === "firebase" ? "Optional" : `Step ${index + 1}`}
                </Chip>
              </div>
              <p className="text-gray-600 dark:text-slate-400 mb-4">
                {step.description}
              </p>
              {renderStepContent()}
            </div>
          </div>
        </CardBody>
      </Card>
    </motion.div>
  );
}
