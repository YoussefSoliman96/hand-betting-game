# Mahjong Hand Betting Game

A modern web-based betting game built using React, Next.js, and Framer Motion. This project evaluates complex state management, UI polish, and scalable architecture.

## Getting Started

1. **Install Dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

2. **Run Development Server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

3. **Play the Game**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Technical Architecture

This application is designed with "feature-readiness" and scalability in mind:

- **Separation of Concerns:** Core game rules and Mahjong deck building are abstracted into pure TypeScript utility functions (`src/lib/gameEngine.ts`). This allows for seamless addition of new tile types or rule changes without touching the UI.
- **State Management:** The React logic is housed inside a custom hook (`src/hooks/useGame.ts`) that exposes a clean API for the components.
- **UI Polish:** We leverage TailwindCSS and HeroUI for a clean aesthetic, and Framer Motion to provide smooth layout transitions and visual feedback during draws.
- **Persistence:** High scores are cleanly persisted locally via `src/hooks/useLeaderboard.ts`.

## AI Utilization Note

This project started from a pre-configured Next.js 15 template containing some of my preferred toolchains (Tailwind, HeroUI, NextThemes). 

During development, AI assistance (GitHub Copilot/Claude) was utilized as a pair-programmer to:
1. **Scaffold Boilerplate:** Rapidly wire up the custom hooks and generate the standard 136 Mahjong tile definitions (Suits, Dragons, Winds).
2. **Animation Polish:** Help tweak Framer Motion parameters (like the 3D `rotateY` spring physics for the tile cards).

The **core architectural decisions**, separation of game logic from UI, and the decision to implement a zero-config `localStorage` leaderboard (for ease of reviewer testing) were manually planned and driven by me.
