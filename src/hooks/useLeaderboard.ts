import { useState, useEffect } from 'react';

export interface LeaderboardEntry {
  name: string;
  score: number;
  date: string;
}

const STORAGE_KEY = 'mahjong-betting-leaderboard';

export function useLeaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setLeaderboard(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse leaderboard', e);
      }
    }
  }, []);

  const addScore = (name: string, score: number) => {
    const newEntry = { name, score, date: new Date().toISOString() };
    const updated = [...leaderboard, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 5); // Keep top 5
    
    setLeaderboard(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return { leaderboard, addScore };
}