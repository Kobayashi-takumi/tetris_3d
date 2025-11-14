import { Block, Position3D, GameField } from '@/types';
import { isInBounds } from '@/lib/utils/validators';

/**
 * Converts block's relative cell positions to absolute field coordinates
 * @param block - The block to get absolute coordinates for
 * @returns Array of absolute positions for each cell of the block
 */
export function getAbsoluteCells(block: Block): Position3D[] {
  return block.cells.map((cell) => ({
    x: cell.x + block.position.x,
    y: cell.y + block.position.y,
    z: cell.z + block.position.z,
  }));
}

/**
 * Checks if a specific position in the field is occupied
 * @param position - The position to check
 * @param field - The game field
 * @returns true if the position is occupied, false otherwise (including out-of-bounds)
 */
export function isFieldOccupied(position: Position3D, field: GameField): boolean {
  if (!isInBounds(position)) {
    return false;
  }
  return field[position.x][position.y][position.z];
}

/**
 * Checks if a block would collide with the field boundaries or occupied cells
 * @param block - The block to check
 * @param field - The game field
 * @returns true if there is a collision, false otherwise
 */
export function checkCollision(block: Block, field: GameField): boolean {
  const absoluteCells = getAbsoluteCells(block);

  for (const cell of absoluteCells) {
    // Check if out of bounds
    if (!isInBounds(cell)) {
      return true; // Collision with boundary
    }

    // Check if field cell is occupied
    if (isFieldOccupied(cell, field)) {
      return true; // Collision with occupied cell
    }
  }

  return false; // No collision
}
