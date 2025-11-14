'use client';

import { GameScene } from './GameScene';
import { Header } from '../UI/Header';
import { Statistics } from '../UI/Statistics';
import { NextBlocks } from '../UI/NextBlocks';
import { Controls } from '../UI/Controls';
import { PauseScreen } from '../UI/PauseScreen';
import { GameOverScreen } from '../UI/GameOverScreen';
import { useGameLoop } from '@/hooks/useGameLoop';
import { useGameLogic } from '@/hooks/useGameLogic';

/**
 * Main game container that integrates all UI components and game hooks
 */
export function GameContainer() {
  // Initialize game loop and logic
  useGameLoop();
  useGameLogic();

  return (
    <div className="relative w-full h-screen">
      {/* UI Overlays */}
      <Header />
      <Statistics />
      <NextBlocks />
      <Controls />

      {/* 3D Game Scene */}
      <GameScene />

      {/* Modal Overlays */}
      <PauseScreen />
      <GameOverScreen />
    </div>
  );
}
