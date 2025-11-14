import { Block, GameField } from '@/types';
import { checkCollision } from './collision';
import { moveBlock } from './blockMovement';

/**
 * Calculates the position where the block would land if dropped straight down
 * @param block - The current block
 * @param field - The game field
 * @returns A new block positioned where it would land (ghost position)
 */
export function calculateGhostPosition(block: Block, field: GameField): Block {
  let ghost = { ...block };

  // Move down (z-) until collision is detected
  while (true) {
    const moved = moveBlock(ghost, 'z-');
    if (checkCollision(moved, field)) {
      // Collision detected, ghost stays at current position
      break;
    }
    ghost = moved;
  }

  return ghost;
}
