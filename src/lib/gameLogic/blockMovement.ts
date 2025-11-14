import { Block, Position3D } from '@/types';
import { rotateAroundX, rotateAroundY, rotateAroundZ } from '@/lib/utils/rotation';

export type Direction = 'x+' | 'x-' | 'y+' | 'y-' | 'z+' | 'z-';
export type Axis = 'x' | 'y' | 'z';

/**
 * Moves a block in the specified direction
 * @param block - The block to move
 * @param direction - The direction to move (x+, x-, y+, y-, z+, z-)
 * @returns A new block with updated position
 */
export function moveBlock(block: Block, direction: Direction): Block {
  const delta: Position3D = { x: 0, y: 0, z: 0 };

  switch (direction) {
    case 'x+':
      delta.x = 1;
      break;
    case 'x-':
      delta.x = -1;
      break;
    case 'y+':
      delta.y = 1;
      break;
    case 'y-':
      delta.y = -1;
      break;
    case 'z+':
      delta.z = 1;
      break;
    case 'z-':
      delta.z = -1;
      break;
  }

  return {
    ...block,
    position: {
      x: block.position.x + delta.x,
      y: block.position.y + delta.y,
      z: block.position.z + delta.z,
    },
  };
}

/**
 * Rotates a block around the specified axis
 * @param block - The block to rotate
 * @param axis - The axis to rotate around (x, y, or z)
 * @param clockwise - Whether to rotate clockwise (true) or counter-clockwise (false)
 * @returns A new block with rotated cells and updated rotation
 */
export function rotateBlock(block: Block, axis: Axis, clockwise: boolean): Block {
  let rotateFn: (point: Position3D, clockwise: boolean) => Position3D;

  switch (axis) {
    case 'x':
      rotateFn = rotateAroundX;
      break;
    case 'y':
      rotateFn = rotateAroundY;
      break;
    case 'z':
      rotateFn = rotateAroundZ;
      break;
  }

  const rotatedCells = block.cells.map((cell) => rotateFn(cell, clockwise));

  // Update rotation angle
  const newRotation = { ...block.rotation };
  const angle = (newRotation[axis] + (clockwise ? 90 : -90)) % 360;
  newRotation[axis] = angle === -0 ? 0 : angle; // Convert -0 to 0

  return {
    ...block,
    cells: rotatedCells,
    rotation: newRotation,
  };
}
