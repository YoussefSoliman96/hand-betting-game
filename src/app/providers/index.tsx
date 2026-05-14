"use client";

import { ReactNode } from "react";
import { ThemeProvider } from "./ThemeProvider";
import { HeroUIProvider } from "@heroui/react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <HeroUIProvider>
      <ThemeProvider>
        {children}
      </ThemeProvider>
    </HeroUIProvider>
  );
}
