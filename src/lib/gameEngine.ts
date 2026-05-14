export type TileType = 'number' | 'wind' | 'dragon';
export type Suit = 'bamboo' | 'character' | 'dot' | 'none';
export type Wind = 'east' | 'south' | 'west' | 'north';
export type Dragon = 'red' | 'green' | 'white';

export interface Tile {
  id: string; // Unique instance ID
  type: TileType;
  suit: Suit;
  name: string;
  faceValue: number; // Face value for numbers, Base value (5) for non-numbers
  currentValue: number; // The dynamic value used in the game
}

export interface Hand {
  id: string;
  tiles: Tile[];
  totalValue: number;
}

export type GameState = 'start' | 'playing' | 'gameover';

export interface DeckState {
  drawPile: Tile[];
  discardPile: Tile[];
  reshuffleCount: number;
}

// Generate a full standard Mahjong deck (136 tiles)
export function generateDeck(): Tile[] {
  const deck: Tile[] = [];
  const suits: Suit[] = ['bamboo', 'character', 'dot'];
  const winds: Wind[] = ['east', 'south', 'west', 'north'];
  const dragons: Dragon[] = ['red', 'green', 'white'];

  let idCounter = 0;

  // Add 4 of each tile
  for (let i = 0; i < 4; i++) {
    // Number tiles
    for (const suit of suits) {
      for (let value = 1; value <= 9; value++) {
        deck.push({
          id: `t_${idCounter++}`,
          type: 'number',
          suit,
          name: `${value} ${suit}`,
          faceValue: value,
          currentValue: value,
        });
      }
    }
    // Wind tiles
    for (const wind of winds) {
      deck.push({
        id: `t_${idCounter++}`,
        type: 'wind',
        suit: 'none',
        name: `${wind} wind`,
        faceValue: 5,
        currentValue: 5,
      });
    }
    // Dragon tiles
    for (const dragon of dragons) {
      deck.push({
        id: `t_${idCounter++}`,
        type: 'dragon',
        suit: 'none',
        name: `${dragon} dragon`,
        faceValue: 5,
        currentValue: 5,
      });
    }
  }

  return shuffle(deck);
}

export function shuffle(array: Tile[]): Tile[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

export function calculateHandValue(tiles: Tile[]): number {
  return tiles.reduce((sum, tile) => sum + tile.currentValue, 0);
}
