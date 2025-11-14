'use client';

import { useAtom, useSetAtom } from 'jotai';
import { statusAtom, fieldAtom, currentBlockAtom, nextBlocksAtom, statisticsAtom } from '@/store';
import { initializeGame } from '@/lib/gameLogic/gameInit';

export function Header() {
  const [status, setStatus] = useAtom(statusAtom);
  const setField = useSetAtom(fieldAtom);
  const setCurrentBlock = useSetAtom(currentBlockAtom);
  const setNextBlocks = useSetAtom(nextBlocksAtom);
  const setStatistics = useSetAtom(statisticsAtom);

  const handleNewGame = () => {
    const gameState = initializeGame();
    setField(gameState.field);
    setCurrentBlock(gameState.currentBlock);
    setNextBlocks(gameState.nextBlocks);
    setStatistics(gameState.statistics);
    setStatus('playing');
  };

  const handlePause = () => {
    if (status === 'playing') {
      setStatus('paused');
    } else if (status === 'paused') {
      setStatus('playing');
    }
  };

  const isGameActive = status === 'playing' || status === 'paused';

  return (
    <div className="absolute top-4 left-4 z-10 flex gap-4">
      <h1 className="text-2xl font-bold text-white">3D Tetris</h1>
      <button
        onClick={handleNewGame}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
      >
        New Game
      </button>
      <button
        onClick={handlePause}
        disabled={!isGameActive}
        className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {status === 'paused' ? 'Resume' : 'Pause'}
      </button>
    </div>
  );
}
