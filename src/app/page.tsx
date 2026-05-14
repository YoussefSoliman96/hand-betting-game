"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Input } from '@heroui/react';
import { GameBoard } from '@root/components/game/GameBoard';
import { useLeaderboard } from '@root/hooks/useLeaderboard';
import { Trophy, PlayCircle } from 'lucide-react';

type AppState = 'menu' | 'playing' | 'gameover';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('menu');
  const [finalScore, setFinalScore] = useState(0);
  const [gameOverReason, setGameOverReason] = useState('');
  const [playerName, setPlayerName] = useState('');
  
  const { leaderboard, addScore } = useLeaderboard();

  const handleGameOver = (score: number, reason: string) => {
    setFinalScore(score);
    setGameOverReason(reason);
    setAppState('gameover');
  };

  const submitScore = () => {
    if (playerName.trim()) {
      addScore(playerName.trim(), finalScore);
    }
    setAppState('menu');
    setPlayerName('');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-gray-900 dark:text-white flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden relative">
      
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-200/20 dark:bg-cyan-900/20 blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-200/20 dark:bg-indigo-900/20 blur-3xl" />

      <AnimatePresence mode="wait">
        {appState === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center w-full max-w-md z-10"
          >
            <div className="text-center mb-10">
              <h1 className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 to-indigo-600 mb-4">
                Mahjong Bet
              </h1>
              <p className="text-gray-500 dark:text-gray-400">Bet higher or lower on the next hand.</p>
            </div>

            <Button
              size="lg"
              color="primary"
              variant="shadow"
              className="w-full font-bold text-lg mb-10 py-6"
              startContent={<PlayCircle className="w-6 h-6" />}
              onPress={() => setAppState('playing')}
            >
              New Game
            </Button>

            <div className="w-full bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-800 p-6">
              <div className="flex items-center gap-2 mb-6">
                <Trophy className="w-5 h-5 text-amber-500" />
                <h2 className="text-xl font-bold">Leaderboard</h2>
              </div>
              
              {leaderboard.length > 0 ? (
                <div className="space-y-3">
                  {leaderboard.map((entry, i) => (
                    <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-gray-400 w-4">{i + 1}</span>
                        <span className="font-medium">{entry.name}</span>
                      </div>
                      <span className="font-bold text-cyan-600 dark:text-cyan-400">{entry.score}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-gray-400 py-4">No scores yet.</div>
              )}
            </div>
          </motion.div>
        )}

        {appState === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full z-10"
          >
            <GameBoard 
              onExit={() => setAppState('menu')}
              onGameOver={handleGameOver}
            />
          </motion.div>
        )}

        {appState === 'gameover' && (
          <motion.div
            key="gameover"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center w-full max-w-md z-10 bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-2xl border border-gray-100 dark:border-slate-800 text-center"
          >
            <h2 className="text-4xl font-black text-gray-800 dark:text-white mb-2">Game Over</h2>
            <p className="text-red-500 dark:text-red-400 font-medium mb-8">{gameOverReason}</p>
            
            <div className="mb-8">
              <span className="text-sm text-gray-500 font-medium uppercase tracking-wider block mb-1">Final Score</span>
              <span className="text-6xl font-black text-cyan-600 dark:text-cyan-400">{finalScore}</span>
            </div>

            <div className="w-full flex flex-col gap-4">
              <Input
                label="Enter your name"
                placeholder="Player 1"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                size="lg"
                variant="bordered"
              />
              <Button
                color="primary"
                size="lg"
                className="font-bold"
                onPress={submitScore}
              >
                Submit Score & Return
              </Button>
              <Button
                color="default"
                variant="light"
                onPress={() => setAppState('menu')}
              >
                Skip
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
