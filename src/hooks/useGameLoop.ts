'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import {
  statusAtom,
  currentBlockAtom,
  fieldAtom,
  nextBlocksAtom,
  statisticsAtom,
} from '@/store';
import { moveBlock } from '@/lib/gameLogic/blockMovement';
import { checkCollision } from '@/lib/gameLogic/collision';
import { fixBlockToField } from '@/lib/gameLogic/gameActions';
import { GAME_CONFIG } from '@/lib/utils/constants';
import { useKeyboard } from './useKeyboard';

/**
 * Game loop hook that handles automatic block falling, timing, and game state updates
 */
export function useGameLoop() {
  const status = useAtomValue(statusAtom);
  const [currentBlock, setCurrentBlock] = useAtom(currentBlockAtom);
  const [field, setField] = useAtom(fieldAtom);
  const [nextBlocks, setNextBlocks] = useAtom(nextBlocksAtom);
  const setStatistics = useSetAtom(statisticsAtom);
  const setStatus = useSetAtom(statusAtom);
  const { isKeyPressed } = useKeyboard();

  const lastFallTime = useRef(0);
  const lastTimeUpdate = useRef(0);

  /**
   * Fixes the current block to the field and processes line clears
   * Uses the shared fixBlockToField function to ensure consistent behavior
   */
  const fixBlock = useCallback(() => {
    if (!currentBlock) return;

    const result = fixBlockToField(currentBlock, field, nextBlocks);

    setField(result.field);

    if (result.linesCleared > 0) {
      setStatistics((prev) => ({
        ...prev,
        linesCleared: prev.linesCleared + result.linesCleared,
      }));
    }

    if (result.isGameOver) {
      setStatus('gameover');
      setCurrentBlock(null);
    } else {
      setCurrentBlock(result.nextBlock);
      setNextBlocks(result.nextBlocks);
    }
  }, [currentBlock, field, nextBlocks, setField, setStatistics, setStatus, setCurrentBlock, setNextBlocks]);

  /**
   * Attempts to move the current block down
   */
  const tryFall = useCallback(() => {
    if (!currentBlock) return;

    const movedBlock = moveBlock(currentBlock, 'z-');

    if (checkCollision(movedBlock, field)) {
      // Can't move down - fix block
      fixBlock();
    } else {
      // Move down successfully
      setCurrentBlock(movedBlock);
    }
  }, [currentBlock, field, fixBlock, setCurrentBlock]);

  // Initialize refs on mount
  useEffect(() => {
    lastFallTime.current = Date.now();
    lastTimeUpdate.current = Date.now();
  }, []);

  // Auto-fall timer with fast drop support
  useEffect(() => {
    if (status !== 'playing' || !currentBlock) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const elapsed = now - lastFallTime.current;

      // Adjust fall interval based on Space key (fast drop)
      const fallInterval = isKeyPressed(' ')
        ? GAME_CONFIG.FALL_INTERVAL / GAME_CONFIG.FAST_FALL_MULTIPLIER
        : GAME_CONFIG.FALL_INTERVAL;

      if (elapsed >= fallInterval) {
        lastFallTime.current = now;
        tryFall();
      }
    }, 100); // Check every 100ms

    return () => clearInterval(interval);
  }, [status, currentBlock, isKeyPressed, tryFall]);

  // Elapsed time updater
  useEffect(() => {
    if (status !== 'playing') return;

    const interval = setInterval(() => {
      const now = Date.now();
      const elapsed = now - lastTimeUpdate.current;

      if (elapsed >= 1000) {
        lastTimeUpdate.current = now;
        setStatistics((prev) => ({
          ...prev,
          elapsedTime: prev.elapsedTime + 1,
        }));
      }
    }, 100); // Check every 100ms

    return () => clearInterval(interval);
  }, [status, setStatistics]);
}
