"use client";

import { ReactNode } from "react";
import { ThemeProvider } from "./ThemeProvider";
import FirebaseAuthProvider from "./FirebaseAuthContext";
import { TRPCProvider } from "./TRPCProvider";
import { HeroUIProvider } from "@root/components/providers/HeroUIProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <TRPCProvider>
      <HeroUIProvider>
        <ThemeProvider>
          <FirebaseAuthProvider>{children}</FirebaseAuthProvider>
        </ThemeProvider>
      </HeroUIProvider>
    </TRPCProvider>
  );
}
