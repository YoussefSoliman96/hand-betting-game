"use client";

import Link from "next/link";
import ThemeSwitch from "./ThemeSwitch";
import { InstructionsModal } from "./InstructionsModal";

export default function Navbar() {
  return (
    <>
      <div className="fixed top-6 left-6 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-lg px-3 py-2 border border-gray-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          <span className="font-bold text-sm text-gray-900 dark:text-white">
            Mahjong Bet
          </span>
        </Link>
      </div>

      <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
        <InstructionsModal />
        <ThemeSwitch />
      </div>
    </>
  );
}
