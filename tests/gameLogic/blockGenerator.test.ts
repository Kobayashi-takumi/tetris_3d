import {
  createBlock,
  generateRandomBlockType,
  generateNextBlocks,
} from '@/lib/gameLogic/blockGenerator';
import { BlockType, Position3D } from '@/types';
import { SPAWN_POSITION } from '@/lib/utils/constants';
import { BLOCK_SHAPES } from '@/lib/utils/blockShapes';

describe('blockGenerator', () => {
  describe('generateRandomBlockType', () => {
    it('should return a valid BlockType', () => {
      const validTypes: BlockType[] = ['I', 'L', 'T', 'O', 'Z'];
      const type = generateRandomBlockType();
      expect(validTypes).toContain(type);
    });

    it('should generate different types over multiple calls', () => {
      const types = new Set<BlockType>();
      // Run 50 times to get reasonable coverage
      for (let i = 0; i < 50; i++) {
        types.add(generateRandomBlockType());
      }
      // Should have at least 2 different types
      expect(types.size).toBeGreaterThanOrEqual(2);
    });
  });

  describe('createBlock', () => {
    it('should create a block with the specified type', () => {
      const block = createBlock('I');
      expect(block.type).toBe('I');
    });

    it('should create a block with default spawn position if not provided', () => {
      const block = createBlock('I');
      expect(block.position).toEqual(SPAWN_POSITION);
    });

    it('should create a block with custom position if provided', () => {
      const customPosition: Position3D = { x: 3, y: 4, z: 10 };
      const block = createBlock('L', customPosition);
      expect(block.position).toEqual(customPosition);
    });

    it('should initialize rotation to zero', () => {
      const block = createBlock('T');
      expect(block.rotation).toEqual({ x: 0, y: 0, z: 0 });
    });

    it('should copy cells from BLOCK_SHAPES', () => {
      const block = createBlock('I');
      expect(block.cells).toEqual(BLOCK_SHAPES['I']);
      expect(block.cells.length).toBe(4);
    });

    it('should create correct cells for L-block', () => {
      const block = createBlock('L');
      expect(block.cells).toEqual(BLOCK_SHAPES['L']);
      expect(block.cells.length).toBe(4);
    });

    it('should create correct cells for T-block', () => {
      const block = createBlock('T');
      expect(block.cells).toEqual(BLOCK_SHAPES['T']);
      expect(block.cells.length).toBe(4);
    });

    it('should create correct cells for O-block', () => {
      const block = createBlock('O');
      expect(block.cells).toEqual(BLOCK_SHAPES['O']);
      expect(block.cells.length).toBe(8);
    });

    it('should create correct cells for Z-block', () => {
      const block = createBlock('Z');
      expect(block.cells).toEqual(BLOCK_SHAPES['Z']);
      expect(block.cells.length).toBe(4);
    });

    it('should not mutate the original BLOCK_SHAPES', () => {
      const originalShape = [...BLOCK_SHAPES['I']];
      const block = createBlock('I');
      block.cells[0] = { x: 999, y: 999, z: 999 };
      expect(BLOCK_SHAPES['I']).toEqual(originalShape);
    });
  });

  describe('generateNextBlocks', () => {
    it('should generate specified number of blocks', () => {
      const nextBlocks = generateNextBlocks(3);
      expect(nextBlocks.length).toBe(3);
    });

    it('should generate zero blocks when count is 0', () => {
      const nextBlocks = generateNextBlocks(0);
      expect(nextBlocks.length).toBe(0);
    });

    it('should generate many blocks when count is large', () => {
      const nextBlocks = generateNextBlocks(10);
      expect(nextBlocks.length).toBe(10);
    });

    it('should generate valid BlockTypes', () => {
      const validTypes: BlockType[] = ['I', 'L', 'T', 'O', 'Z'];
      const nextBlocks = generateNextBlocks(5);
      nextBlocks.forEach((type) => {
        expect(validTypes).toContain(type);
      });
    });

    it('should generate random blocks (not all the same)', () => {
      const nextBlocks = generateNextBlocks(20);
      const uniqueTypes = new Set(nextBlocks);
      // With 20 blocks, we should get at least 2 different types
      expect(uniqueTypes.size).toBeGreaterThanOrEqual(2);
    });
  });
});
