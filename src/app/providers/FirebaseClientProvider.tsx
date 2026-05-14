"use client";
import { firebaseConfig, isFirebaseConfigured } from "@root/shared/safe-consts";
import { initializeApp, FirebaseApp } from "firebase/app";
import { createContext, useState } from "react";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

export const firebaseClientContext = createContext<{
  firebaseApp: FirebaseApp | null;
  isFirebaseEnabled: boolean;
} | null>(null);

export function FirebaseClientProvider(props: { children: React.ReactNode }) {
  // Only initialize Firebase if configuration is available
  const firebaseApp = useState<FirebaseApp | null>(() => {
    if (isFirebaseConfigured && firebaseConfig) {
      try {
        return initializeApp(firebaseConfig);
      } catch (error) {
        console.warn("Firebase initialization failed:", error);
        return null;
      }
    }
    return null;
  })[0];

  return (
    <firebaseClientContext.Provider
      value={{
        firebaseApp,
        isFirebaseEnabled: firebaseApp !== null,
      }}
    >
      {props.children}
    </firebaseClientContext.Provider>
  );
}
