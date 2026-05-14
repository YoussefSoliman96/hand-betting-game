import { Zap, Shield, Code2 } from "lucide-react";

export const FEATURE_CARDS = [
  {
    id: "lightning-fast",
    icon: Zap,
    iconColor: "text-yellow-500",
    title: "Lightning Fast",
    description: "Next.js 15 with Turbopack for instant development",
    delay: 0.2,
  },
  {
    id: "type-safe",
    icon: Shield,
    iconColor: "text-cyan-500",
    title: "Type Safe",
    description: "Full TypeScript with tRPC for end-to-end safety",
    delay: 0.3,
  },
  {
    id: "ready-to-ship",
    icon: Code2,
    iconColor: "text-purple-500",
    title: "Ready to Ship",
    description: "Pre-configured with best practices and deployment ready",
    delay: 0.4,
  },
];

export const NEXT_STEPS = {
  quickSetup: {
    title: "🚀 Quick Setup",
    color: "text-cyan-600 dark:text-cyan-400",
    items: [
      {
        text: "Run ",
        code: "pnpm install",
        suffix: " to install dependencies",
      },
      {
        text: "Initialize your Git repo and connect to GitHub",
      },
      {
        text: "Copy ",
        code: ".env.local.example",
        suffix: " and configure Firebase",
      },
    ],
  },
  documentation: {
    title: "📚 Documentation",
    color: "text-purple-600 dark:text-purple-400",
    items: [
      {
        text: "Check ",
        code: "SETUP.md",
        suffix: " for detailed instructions",
      },
      {
        text: "Run ",
        code: "./setup.ps1",
        suffix: " for automated setup",
      },
      {
        text: "Use ",
        code: "GETTING_STARTED.md",
        suffix: " as quick reference",
      },
    ],
  },
};
