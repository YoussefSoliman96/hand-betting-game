"use client";

import Link from "next/link";
import { Shield } from "lucide-react";
import ThemeSwitch from "./ThemeSwitch";
import UserAccountMenu from "./UserAccountMenu";

export default function Navbar() {
  return (
    <>
      <div className="fixed top-6 left-6 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-lg px-3 py-2 border border-gray-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          <Shield className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
          <span className="font-bold text-sm text-gray-900 dark:text-white">
            Stack Guard
          </span>
        </Link>
      </div>

      <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
        <ThemeSwitch />
        <UserAccountMenu />
      </div>
    </>
  );
}
