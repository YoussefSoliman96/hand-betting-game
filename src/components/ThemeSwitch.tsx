"use client";

import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useTheme } from "../app/providers/ThemeProvider";

export default function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [actualTheme, setActualTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    setMounted(true);

    // Get the actual applied theme from the DOM
    const getActualTheme = () => {
      if (typeof window !== "undefined") {
        const isDark = document.documentElement.classList.contains("dark");
        return isDark ? "dark" : "light";
      }
      return "light";
    };

    setActualTheme(getActualTheme());

    // Listen for theme changes in the DOM
    const observer = new MutationObserver(() => {
      setActualTheme(getActualTheme());
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  // Also update when theme prop changes
  useEffect(() => {
    if (mounted) {
      const getActualTheme = () => {
        if (typeof window !== "undefined") {
          const isDark = document.documentElement.classList.contains("dark");
          return isDark ? "dark" : "light";
        }
        return "light";
      };
      setActualTheme(getActualTheme());
    }
  }, [theme, mounted]);

  const handleThemeChange = () => {
    // Simple toggle: light ↔ dark
    setTheme(actualTheme === "dark" ? "light" : "dark");
  };

  if (!mounted) {
    return (
      <button className="relative h-10 w-10 rounded-full bg-transparent p-2 outline-none">
        <div className="absolute inset-0 rounded-full opacity-0"></div>
        <div className="relative z-10 flex h-full w-full items-center justify-center">
          <Sun className="h-5 w-5 text-orange-500" />
        </div>
      </button>
    );
  }

  const isDark = actualTheme === "dark";

  return (
    <motion.button
      onClick={handleThemeChange}
      className="relative h-10 w-10 rounded-full bg-transparent p-2 outline-none"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={false}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <motion.div
        className="absolute inset-0 rounded-full"
        initial={false}
        animate={{
          backgroundColor: isDark
            ? "rgba(30, 58, 138, 0.2)"
            : "rgba(234, 88, 12, 0.2)",
        }}
        transition={{ duration: 0.6 }}
      />
      <motion.div
        className="relative z-10 flex h-full w-full items-center justify-center"
        initial={false}
        animate={{ rotate: isDark ? 0 : 180 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
      >
        <motion.div
          className="absolute"
          animate={{ opacity: isDark ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <Moon className="h-5 w-5 text-blue-400" />
        </motion.div>
        <motion.div
          className="absolute"
          animate={{ opacity: isDark ? 0 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <Sun className="h-5 w-5 text-orange-500" />
        </motion.div>
      </motion.div>
    </motion.button>
  );
}
