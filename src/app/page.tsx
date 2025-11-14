'use client';

import { useEffect } from 'react';
import { useSetAtom } from 'jotai';
import {
  statusAtom,
  fieldAtom,
  currentBlockAtom,
  nextBlocksAtom,
  statisticsAtom,
} from '@/store';
import { initializeGame } from '@/lib/gameLogic/gameInit';
import { GameContainer } from '@/components/Game/GameContainer';

export default function Home() {
  const setStatus = useSetAtom(statusAtom);
  const setField = useSetAtom(fieldAtom);
  const setCurrentBlock = useSetAtom(currentBlockAtom);
  const setNextBlocks = useSetAtom(nextBlocksAtom);
  const setStatistics = useSetAtom(statisticsAtom);

  useEffect(() => {
    // Initialize game state
    const gameState = initializeGame();
    setStatus(gameState.status);
    setField(gameState.field);
    setCurrentBlock(gameState.currentBlock);
    setNextBlocks(gameState.nextBlocks);
    setStatistics(gameState.statistics);
  }, [setStatus, setField, setCurrentBlock, setNextBlocks, setStatistics]);

  return (
    <main className="w-full h-screen">
      <GameContainer />
    </main>
  );
}
