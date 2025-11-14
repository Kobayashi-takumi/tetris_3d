import { GameState } from '@/types';
import { createEmptyField } from '@/lib/utils/fieldUtils';
import { createBlock, generateNextBlocks } from './blockGenerator';

/**
 * Initializes a new game state with default values
 * @returns A new GameState object ready to start playing
 */
export function initializeGame(): GameState {
  // Generate 4 blocks total: 1 for current block + 3 for next blocks queue
  const allBlocks = generateNextBlocks(4);
  const [currentBlockType, ...nextBlockTypes] = allBlocks;

  return {
    status: 'idle',
    field: createEmptyField(),
    currentBlock: createBlock(currentBlockType),
    nextBlocks: nextBlockTypes,
    statistics: {
      linesCleared: 0,
      elapsedTime: 0,
    },
  };
}
