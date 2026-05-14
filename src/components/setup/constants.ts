import {
  Download,
  Terminal,
  Settings,
  Database,
  Zap,
  ExternalLink,
} from "lucide-react";

export const SETUP_STEPS = [
  {
    id: "pnpm",
    title: "Install pnpm",
    icon: Download,
    description: "Install pnpm package manager (faster alternative to npm)",
    commands: [
      "# Install pnpm globally",
      "npm install -g pnpm",
      "# Verify installation",
      "pnpm --version",
    ],
  },
  {
    id: "install",
    title: "Install Dependencies",
    icon: Download,
    description: "Install project dependencies with pnpm",
    commands: ["cd stack-guard", "pnpm install"],
  },
  {
    id: "git",
    title: "Initialize Git Repository",
    icon: Terminal,
    description: "Set up your own Git repository for version control",
    commands: [
      "git init",
      "git add .",
      'git commit -m "Initial commit: Stack Guard setup"',
      "# Connect to your GitHub repo:",
      "git remote add origin https://github.com/yourusername/your-repo.git",
      "git branch -M main",
      "git push -u origin main",
    ],
  },
  {
    id: "env",
    title: "Environment Variables",
    icon: Settings,
    description: "Set up your configuration file (Firebase is optional)",
    commands: [
      "cp .env.local.example .env.local",
      "# Edit .env.local with your values",
      "# Note: Firebase vars are optional - app works without them",
    ],
  },
  {
    id: "firebase",
    title: "Firebase Setup (Optional)",
    icon: Database,
    description:
      "Configure your Firebase project for authentication and database",
    isExternal: true,
  },
  {
    id: "run",
    title: "Start Development",
    icon: Zap,
    description: "Launch your development server",
    commands: ["pnpm dev"],
  },
  {
    id: "deploy",
    title: "Deploy to Vercel",
    icon: ExternalLink,
    description: "Deploy your app to production with Vercel",
    isExternal: true,
  },
];

export const ENV_VARS = [
  {
    name: "NEXT_PUBLIC_FIREBASE_API_KEY",
    description: "Firebase API Key (optional - for authentication)",
    required: false,
  },
  {
    name: "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
    description: "Firebase Auth Domain (optional - for authentication)",
    required: false,
  },
  {
    name: "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
    description: "Firebase Project ID (optional - for authentication)",
    required: false,
  },
  {
    name: "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
    description: "Firebase Storage Bucket (optional - for file storage)",
    required: false,
  },
  {
    name: "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
    description:
      "Firebase Messaging Sender ID (optional - for push notifications)",
    required: false,
  },
  {
    name: "NEXT_PUBLIC_FIREBASE_APP_ID",
    description: "Firebase App ID (optional - for analytics)",
    required: false,
  },
  {
    name: "GOOGLE_APPLICATION_CREDENTIALS_JSON",
    description:
      "Firebase Admin Service Account (optional - for server-side features)",
    required: false,
  },
];
