import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { Tile } from '@root/lib/gameEngine';

interface TileCardProps {
  tile: Tile;
  size?: 'sm' | 'md' | 'lg';
  isRevealed?: boolean;
}

const getTileVisual = (tile: Tile) => {
  if (tile.type === 'wind') {
    const windMap = { east: '東', south: '南', west: '西', north: '北' };
    return { char: windMap[tile.name.split(' ')[0] as keyof typeof windMap] || '?', color: 'text-blue-600 dark:text-blue-400' };
  }
  if (tile.type === 'dragon') {
    const dragonMap = { red: '中', green: '發', white: '白' };
    const colorMap = { red: 'text-red-600', green: 'text-green-600', white: 'text-blue-500' };
    const key = tile.name.split(' ')[0] as keyof typeof dragonMap;
    return { char: dragonMap[key] || '?', color: colorMap[key] || 'text-gray-800' };
  }
  
  // Number tiles
  if (tile.suit === 'character') return { char: '萬', count: tile.faceValue, color: 'text-red-700 dark:text-red-500' };
  if (tile.suit === 'bamboo') return { char: '|', count: tile.faceValue, color: 'text-green-700 dark:text-green-500' };
  if (tile.suit === 'dot') return { char: '●', count: tile.faceValue, color: 'text-blue-800 dark:text-blue-400' };
  
  return { char: '?', color: 'text-gray-800' };
};

export function TileCard({ tile, size = 'md', isRevealed = true }: TileCardProps) {
  const visual = getTileVisual(tile);
  
  const sizeClasses = {
    sm: 'w-10 h-14 text-xs',
    md: 'w-16 h-24 text-base',
    lg: 'w-24 h-36 text-xl',
  };

  const isDynamic = tile.type !== 'number';

  return (
    <motion.div
      initial={{ rotateY: 180, opacity: 0, y: -20 }}
      animate={{ rotateY: isRevealed ? 0 : 180, opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.4, type: 'spring' }}
      className={clsx(
        "relative rounded-md flex flex-col items-center justify-between border-2 border-b-4 border-r-4",
        "bg-white dark:bg-slate-100 border-gray-200 dark:border-gray-300",
        sizeClasses[size],
        !isRevealed && "bg-emerald-700 border-emerald-900"
      )}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {isRevealed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-between p-1 backface-hidden">
          {/* Top Left Value */}
          <div className="w-full flex justify-start">
            <span className={clsx("font-bold font-mono leading-none", visual.color)}>
              {tile.currentValue}
            </span>
          </div>

          {/* Center Graphic */}
          <div className={clsx("flex-1 flex flex-wrap items-center justify-center gap-0.5", visual.color)}>
            {visual.count ? (
              Array.from({ length: visual.count }).map((_, i) => (
                <span key={i} className="leading-none text-center" style={{ fontSize: size === 'lg' ? '1.5rem' : size === 'md' ? '1rem' : '0.6rem' }}>
                  {visual.char}
                </span>
              ))
            ) : (
              <span className="font-bold font-serif" style={{ fontSize: size === 'lg' ? '3rem' : size === 'md' ? '2rem' : '1rem' }}>
                {visual.char}
              </span>
            )}
          </div>

          {/* Bottom Right dynamic indicator if non-number */}
          {isDynamic && (
            <div className="w-full flex justify-end">
              <span className="text-[0.6rem] font-bold text-amber-600 bg-amber-100 rounded px-1">
                Base: {tile.faceValue}
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className="absolute inset-0 backface-hidden [transform:rotateY(180deg)] rounded bg-emerald-800" />
      )}
    </motion.div>
  );
}