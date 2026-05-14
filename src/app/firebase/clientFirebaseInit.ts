import { initializeApp, FirebaseApp } from "firebase/app";
import { firebaseConfig, isFirebaseConfigured } from "@root/shared/safe-consts";

// Only initialize Firebase if configuration is available
export const app: FirebaseApp | null =
  isFirebaseConfigured && firebaseConfig ? initializeApp(firebaseConfig) : null;

// Helper function to check if Firebase is available
export const isFirebaseAvailable = () => app !== null;
