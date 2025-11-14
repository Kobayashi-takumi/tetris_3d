'use client';

import { useAtomValue, useSetAtom } from 'jotai';
import { statusAtom, statisticsAtom, fieldAtom, currentBlockAtom, nextBlocksAtom } from '@/store';
import { initializeGame } from '@/lib/gameLogic/gameInit';

/**
 * Formats elapsed time in seconds to MM:SS format
 * @param seconds - Total seconds elapsed
 * @returns Formatted time string (MM:SS)
 */
function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export function GameOverScreen() {
  const status = useAtomValue(statusAtom);
  const statistics = useAtomValue(statisticsAtom);
  const setStatus = useSetAtom(statusAtom);
  const setField = useSetAtom(fieldAtom);
  const setCurrentBlock = useSetAtom(currentBlockAtom);
  const setNextBlocks = useSetAtom(nextBlocksAtom);
  const setStatistics = useSetAtom(statisticsAtom);

  if (status !== 'gameover') {
    return null;
  }

  const handlePlayAgain = () => {
    const gameState = initializeGame();
    setField(gameState.field);
    setCurrentBlock(gameState.currentBlock);
    setNextBlocks(gameState.nextBlocks);
    setStatistics(gameState.statistics);
    setStatus('playing');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
      <div className="text-center bg-gray-900 p-12 rounded-xl border-4 border-red-500">
        <h1 className="text-7xl font-bold text-red-500 mb-8">GAME OVER</h1>

        <div className="mb-8 space-y-4 text-2xl text-white">
          <div className="flex justify-between gap-8">
            <span className="text-gray-300">Lines Cleared:</span>
            <span className="font-bold text-green-400">{statistics.linesCleared}</span>
          </div>
          <div className="flex justify-between gap-8">
            <span className="text-gray-300">Time:</span>
            <span className="font-bold font-mono text-blue-400">{formatTime(statistics.elapsedTime)}</span>
          </div>
        </div>

        <button
          onClick={handlePlayAgain}
          className="px-12 py-4 text-2xl bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-bold"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
