import { Block, GameField, BlockType } from '@/types';
import { getAbsoluteCells } from './collision';
import { clearLines } from './lineClear';
import { checkGameOver } from './gameOver';
import { createBlock, generateNextBlocks } from './blockGenerator';

export interface FixBlockResult {
  field: GameField;
  linesCleared: number;
  nextBlock: Block | null;
  nextBlocks: BlockType[];
  isGameOver: boolean;
}

/**
 * Fixes the current block to the field and handles line clearing
 * This is a shared function used by both automatic falling and hard drop
 *
 * @param block - The block to fix to the field
 * @param field - The current game field
 * @param nextBlocks - The queue of next blocks
 * @returns Result containing updated field, statistics, and next block info
 */
export function fixBlockToField(
  block: Block,
  field: GameField,
  nextBlocks: BlockType[]
): FixBlockResult {
  // 1. Write block to field
  const newField = structuredClone(field);
  const cells = getAbsoluteCells(block);
  cells.forEach((cell) => {
    newField[cell.x][cell.y][cell.z] = true;
  });

  // 2. Clear lines
  const { field: clearedField, linesCleared } = clearLines(newField);

  // 3. Check if we have next blocks
  if (nextBlocks.length === 0) {
    return {
      field: clearedField,
      linesCleared,
      nextBlock: null,
      nextBlocks: [],
      isGameOver: true,
    };
  }

  // 4. Spawn next block
  const [nextType, ...remaining] = nextBlocks;
  const newBlock = createBlock(nextType);

  // 5. Check game over
  const isGameOver = checkGameOver(newBlock, clearedField);

  return {
    field: clearedField,
    linesCleared,
    nextBlock: isGameOver ? null : newBlock,
    nextBlocks: isGameOver ? remaining : [...remaining, ...generateNextBlocks(1)],
    isGameOver,
  };
}
