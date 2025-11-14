import { Block, GameField } from '@/types';
import { checkCollision } from './collision';

/**
 * Checks if the game is over by detecting if a new block cannot be placed
 * @param block - The block to check (typically a newly spawned block)
 * @param field - The current game field
 * @returns true if the game is over (block collides at spawn position)
 */
export function checkGameOver(block: Block, field: GameField): boolean {
  // Game is over if the new block collides with the field at its spawn position
  return checkCollision(block, field);
}
