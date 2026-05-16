import { useState, useCallback, useEffect } from 'react';
import { Tile, Hand, generateDeck, calculateHandValue, shuffle, GameState } from '../lib/gameEngine';

const HAND_SIZE = 3;

export function useGame() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [deck, setDeck] = useState<Tile[]>([]);
  const [discardPile, setDiscardPile] = useState<Tile[]>([]);
  const [reshuffleCount, setReshuffleCount] = useState(0);
  
  const [currentHand, setCurrentHand] = useState<Hand | null>(null);
  const [history, setHistory] = useState<Hand[]>([]);
  
  const [score, setScore] = useState(0);
  const [gameOverReason, setGameOverReason] = useState<string | null>(null);

  // Initialize a new game
  const startNewGame = useCallback(() => {
    const newDeck = generateDeck();
    
    const initialHandTiles = newDeck.slice(0, HAND_SIZE);
    const initialDeck = newDeck.slice(HAND_SIZE);
    
    setDeck(initialDeck);
    setDiscardPile([]);
    setReshuffleCount(0);
    setScore(0);
    setGameOverReason(null);
    setHistory([]);
    
    setCurrentHand({
      id: Math.random().toString(36).substring(7),
      tiles: initialHandTiles,
      totalValue: calculateHandValue(initialHandTiles)
    });
    
    setGameState('playing');
  }, []);

  // Core drawing logic handling reshuffles
  const drawTiles = useCallback((numTiles: number): { drawn: Tile[], newDeck: Tile[], newDiscard: Tile[], newReshuffles: number, isGameOver: boolean, reason?: string } => {
    let currentDrawPile = [...deck];
    let currentDiscardPile = [...discardPile];
    let currentReshuffles = reshuffleCount;
    const drawnTiles: Tile[] = [];

    for (let i = 0; i < numTiles; i++) {
      if (currentDrawPile.length === 0) {
        currentReshuffles++;
        if (currentReshuffles >= 3) {
          return { drawn: [], newDeck: currentDrawPile, newDiscard: currentDiscardPile, newReshuffles: currentReshuffles, isGameOver: true, reason: 'The Draw Pile ran out of tiles for the 3rd time.' };
        }
        // Reshuffle discard + fresh deck into draw pile
        const freshDeck = generateDeck();
        currentDrawPile = shuffle([...currentDiscardPile, ...freshDeck]);
        currentDiscardPile = [];
      }
      drawnTiles.push(currentDrawPile.pop()!);
    }

    return { 
      drawn: drawnTiles, 
      newDeck: currentDrawPile, 
      newDiscard: currentDiscardPile, 
      newReshuffles: currentReshuffles, 
      isGameOver: false 
    };
  }, [deck, discardPile, reshuffleCount]);

  const placeBet = useCallback((bet: 'higher' | 'lower') => {
    if (!currentHand || gameState !== 'playing') return;

    const { drawn, newDeck, newDiscard, newReshuffles, isGameOver, reason } = drawTiles(HAND_SIZE);
    
    if (isGameOver) {
      setGameOverReason(reason || 'Game Over');
      setGameState('gameover');
      return;
    }

    const newHandValue = calculateHandValue(drawn);
    const oldHandValue = currentHand.totalValue;

    // Check Win/Loss
    const isWin = (bet === 'higher' && newHandValue > oldHandValue) || 
                  (bet === 'lower' && newHandValue < oldHandValue);
    
    // Evaluate draw tie
    const isTie = newHandValue === oldHandValue;

    // Apply dynamic scaling
    let valueReachedLimit = false;
    let limitReason = '';

    const updatedDrawnTiles = drawn.map(tile => {
      if (tile.type === 'wind' || tile.type === 'dragon') {
        const newValue = isTie ? tile.currentValue : (isWin ? tile.currentValue + 1 : tile.currentValue - 1);
        
        if (newValue <= 0 || newValue >= 10) {
          valueReachedLimit = true;
          limitReason = `A tile (${tile.name}) reached value ${newValue}.`;
        }

        return { ...tile, currentValue: newValue };
      }
      return tile;
    });

    const finalHandValue = calculateHandValue(updatedDrawnTiles);
    const newHand: Hand = {
      id: Math.random().toString(36).substring(7),
      tiles: updatedDrawnTiles,
      totalValue: finalHandValue
    };

    // Update state
    setDeck(newDeck);
    setDiscardPile([...newDiscard, ...currentHand.tiles]);
    setReshuffleCount(newReshuffles);
    setHistory([currentHand, ...history].slice(0, 10)); // keep last 10 for UI performance
    setCurrentHand(newHand);
    
    if (!isTie) {
      setScore(prev => prev + (isWin ? 100 : -50));
    }

    if (valueReachedLimit) {
      setGameOverReason(limitReason);
      setGameState('gameover');
    }
    
  }, [currentHand, gameState, drawTiles, history]);

  return {
    gameState,
    score,
    deckCount: deck.length,
    discardCount: discardPile.length,
    reshuffleCount,
    currentHand,
    history,
    gameOverReason,
    startNewGame,
    placeBet,
    quitGame: () => setGameState('start'),
    debugEndGame: () => {
      setGameOverReason('Debug: Game Over triggered manually.');
      setGameState('gameover');
    }
  };
}