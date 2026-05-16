import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@root/hooks/useGame';
import { TileCard } from './TileCard';
import { Button } from '@heroui/react';
import { ArrowUpCircle, ArrowDownCircle, Layers, RefreshCw, LogOut } from 'lucide-react';
import { Hand } from '@root/lib/gameEngine';

export function GameBoard({ onExit, onGameOver }: { onExit: () => void, onGameOver: (score: number, reason: string) => void }) {
  const game = useGame();
  
  // To show brief loading/drawing states, track which direction was clicked
  const [drawingDirection, setDrawingDirection] = useState<'higher' | 'lower' | null>(null);

  // Sync game over state with parent
  if (game.gameState === 'gameover' && game.gameOverReason) {
    setTimeout(() => onGameOver(game.score, game.gameOverReason!), 0);
  }

  // Start game on mount if not started
  if (game.gameState === 'start') {
    game.startNewGame();
    return null;
  }

  const handleBet = (direction: 'higher' | 'lower') => {
    setDrawingDirection(direction);
    // Add small delay for visual drawing effect
    setTimeout(() => {
      game.placeBet(direction);
      setDrawingDirection(null);
    }, 600);
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row gap-6 p-4 md:h-[600px]">
      {/* Main Play Area */}
      <div className="flex-1 flex flex-col gap-8 bg-white/50 dark:bg-slate-900/50 backdrop-blur rounded-3xl p-6 md:p-10 shadow-xl border border-gray-100 dark:border-slate-800">
        
        {/* Header Stats */}
        <div className="flex justify-between items-center bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
          <div className="flex flex-col">
            <span className="text-sm text-gray-500 font-medium">Current Score</span>
            <span className="text-3xl font-black text-cyan-600 dark:text-cyan-400">{game.score}</span>
          </div>
          
          <div className="flex gap-4">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <Layers className="w-5 h-5" />
              <div className="flex flex-col text-xs font-bold">
                <span>Draw: {game.deckCount}</span>
                <span className="text-gray-400">Discard: {game.discardCount}</span>
              </div>
            </div>
            {game.reshuffleCount > 0 && (
              <div className="flex items-center gap-1 text-amber-600 bg-amber-50 dark:bg-amber-900/20 px-3 py-1 rounded-full text-xs font-bold">
                <RefreshCw className="w-3 h-3" />
                Reshuffles: {game.reshuffleCount}/3
              </div>
            )}
          </div>
        </div>

        {/* Current Hand */}
        <div className="flex flex-col items-center flex-1 justify-center min-h-[300px] gap-8">
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200 mb-2">Current Hand Value</h2>
            <div className="inline-flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white w-20 h-20 rounded-full text-4xl font-black shadow-lg">
              {game.currentHand?.totalValue || 0}
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <AnimatePresence mode="popLayout">
              {game.currentHand?.tiles.map((tile, i) => (
                <motion.div
                  key={tile.id}
                  initial={{ scale: 0.8, opacity: 0, x: 50 }}
                  animate={{ scale: 1, opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <TileCard tile={tile} size="lg" />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-6">
          <Button
            size="lg"
            color="danger"
            variant="shadow"
            className="w-40 font-bold text-lg"
            onClick={() => handleBet('lower')}
            isLoading={drawingDirection === 'lower'}
            isDisabled={drawingDirection === 'higher'}
            startContent={drawingDirection !== 'lower' && <ArrowDownCircle />}
          >
            Bet Lower
          </Button>
          <Button
            size="lg"
            color="success"
            variant="shadow"
            className="w-40 font-bold text-lg"
            onClick={() => handleBet('higher')}
            isLoading={drawingDirection === 'higher'}
            isDisabled={drawingDirection === 'lower'}
            startContent={drawingDirection !== 'higher' && <ArrowUpCircle />}
          >
            Bet Higher
          </Button>
        </div>
      </div>

      {/* History Sidebar */}
      <div className="w-full md:w-80 flex flex-col gap-4 h-[450px] md:h-auto">
        <div className="flex gap-2">
          <Button 
            variant="flat" 
            color="default" 
            startContent={<LogOut className="w-4 h-4" />}
            className="flex-1 font-bold bg-white dark:bg-slate-800 shadow-sm"
            onPress={onExit}
          >
            Exit to Menu
          </Button>

          {/* Hidden debug button for easily ending a round */}
          <Button
            isIconOnly
            variant="flat"
            color="danger"
            className="bg-white dark:bg-slate-800 shadow-sm"
            onPress={game.debugEndGame}
            title="Force Game Over (Debug)"
          >
            X
          </Button>
        </div>

        <div className="flex-1 bg-white/50 dark:bg-slate-900/50 backdrop-blur rounded-3xl p-6 shadow-xl border border-gray-100 dark:border-slate-800 overflow-hidden flex flex-col">
          <h3 className="font-bold text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
            History <span className="bg-gray-200 dark:bg-slate-700 px-2 py-0.5 rounded text-xs">{game.history.length}</span>
          </h3>
          
          <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
            <AnimatePresence>
              {game.history.map((hand: Hand, idx) => (
                <motion.div
                  key={hand.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="bg-white dark:bg-slate-800 p-3 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm flex items-center justify-between"
                >
                  <div className="flex gap-2">
                    {hand.tiles.map(tile => (
                      <TileCard key={tile.id} tile={tile} size="sm" />
                    ))}
                  </div>
                  <div className="font-black text-xl text-gray-500 w-10 text-center">
                    {hand.totalValue}
                  </div>
                </motion.div>
              ))}
              {game.history.length === 0 && (
                <div className="text-center text-gray-400 dark:text-gray-500 text-sm py-10">
                  No history yet.<br/>Place a bet to start.
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}