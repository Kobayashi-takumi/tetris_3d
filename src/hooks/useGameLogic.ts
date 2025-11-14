'use client';

import { useEffect } from 'react';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import {
  statusAtom,
  currentBlockAtom,
  fieldAtom,
  nextBlocksAtom,
  statisticsAtom
} from '@/store';
import { moveBlock, rotateBlock } from '@/lib/gameLogic/blockMovement';
import { checkCollision } from '@/lib/gameLogic/collision';
import { fixBlockToField } from '@/lib/gameLogic/gameActions';

/**
 * Game logic hook that handles keyboard controls and block manipulation
 */
export function useGameLogic() {
  const status = useAtomValue(statusAtom);
  const [currentBlock, setCurrentBlock] = useAtom(currentBlockAtom);
  const field = useAtomValue(fieldAtom);
  const [gameStatus, setStatus] = useAtom(statusAtom);
  const nextBlocks = useAtomValue(nextBlocksAtom);
  const setField = useSetAtom(fieldAtom);
  const setNextBlocks = useSetAtom(nextBlocksAtom);
  const setStatistics = useSetAtom(statisticsAtom);

  useEffect(() => {
    if (status !== 'playing' || !currentBlock) return;

    const handleKeyPress = (event: KeyboardEvent) => {
      // Prevent default for game keys
      const gameKeys = [
        'a', 'd', 'w', 's', 'q', 'e', 'r', 'f', 't', 'g',
        'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
        'Enter', 'Shift', ' ', 'p', 'Escape'
      ];
      if (gameKeys.includes(event.key.toLowerCase()) || gameKeys.includes(event.key)) {
        event.preventDefault();
      }

      const key = event.key.toLowerCase();
      let newBlock = currentBlock;

      // Movement
      if (key === 'a' || key === 'arrowleft') {
        newBlock = moveBlock(currentBlock, 'x-');
      } else if (key === 'd' || key === 'arrowright') {
        newBlock = moveBlock(currentBlock, 'x+');
      } else if (key === 'w' || key === 'arrowup') {
        newBlock = moveBlock(currentBlock, 'y+');
      } else if (key === 's' || key === 'arrowdown') {
        newBlock = moveBlock(currentBlock, 'y-');
      }
      // Rotation
      else if (key === 'q') {
        newBlock = rotateBlock(currentBlock, 'z', false); // Z counter-clockwise
      } else if (key === 'e') {
        newBlock = rotateBlock(currentBlock, 'z', true); // Z clockwise
      } else if (key === 'r') {
        newBlock = rotateBlock(currentBlock, 'x', false); // X counter-clockwise
      } else if (key === 'f') {
        newBlock = rotateBlock(currentBlock, 'x', true); // X clockwise
      } else if (key === 't') {
        newBlock = rotateBlock(currentBlock, 'y', false); // Y counter-clockwise
      } else if (key === 'g') {
        newBlock = rotateBlock(currentBlock, 'y', true); // Y clockwise
      }
      // Hard drop - IMMEDIATELY fix block to field
      else if (key === 'enter' || event.key === 'Shift') {
        // Find lowest valid position
        let droppingBlock = currentBlock;
        while (true) {
          const nextBlock = moveBlock(droppingBlock, 'z-');
          if (checkCollision(nextBlock, field)) {
            break;
          }
          droppingBlock = nextBlock;
        }

        // Immediately fix the block to the field
        const result = fixBlockToField(droppingBlock, field, nextBlocks);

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

        return; // Exit early, don't process newBlock
      }
      // Pause toggle
      else if (key === 'p' || key === 'escape') {
        setStatus(gameStatus === 'playing' ? 'paused' : 'playing');
        return;
      }

      // Only update if no collision
      if (newBlock !== currentBlock && !checkCollision(newBlock, field)) {
        setCurrentBlock(newBlock);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [status, currentBlock, field, gameStatus, nextBlocks, setCurrentBlock, setStatus, setField, setNextBlocks, setStatistics]);
}
