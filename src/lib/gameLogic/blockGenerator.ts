import { Block, BlockType, Position3D } from '@/types';
import { BLOCK_SHAPES } from '@/lib/utils/blockShapes';
import { SPAWN_POSITION } from '@/lib/utils/constants';

const BLOCK_TYPES: BlockType[] = ['I', 'L', 'T', 'O', 'Z'];

/**
 * Generates a random block type
 * @returns A random BlockType
 */
export function generateRandomBlockType(): BlockType {
  const index = Math.floor(Math.random() * BLOCK_TYPES.length);
  return BLOCK_TYPES[index];
}

/**
 * Creates a new block with the specified type and position
 * @param type - The type of block to create
 * @param position - Optional position for the block (defaults to SPAWN_POSITION)
 * @returns A new Block object
 */
export function createBlock(type: BlockType, position?: Position3D): Block {
  return {
    type,
    position: position || SPAWN_POSITION,
    rotation: { x: 0, y: 0, z: 0 },
    cells: structuredClone(BLOCK_SHAPES[type]),
  };
}

/**
 * Generates an array of random block types for the next blocks queue
 * @param count - Number of blocks to generate
 * @returns Array of BlockTypes
 */
export function generateNextBlocks(count: number): BlockType[] {
  return Array.from({ length: count }, () => generateRandomBlockType());
}
