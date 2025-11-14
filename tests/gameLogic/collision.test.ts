import { checkCollision, getAbsoluteCells, isFieldOccupied } from '@/lib/gameLogic/collision';
import { createBlock } from '@/lib/gameLogic/blockGenerator';
import { createEmptyField } from '@/lib/utils/fieldUtils';
import { Position3D, GameField } from '@/types';

describe('collision detection', () => {
  describe('getAbsoluteCells', () => {
    it('should return absolute coordinates for block cells', () => {
      const block = createBlock('I', { x: 5, y: 5, z: 10 });
      const absoluteCells = getAbsoluteCells(block);

      expect(absoluteCells.length).toBe(4);
      expect(absoluteCells[0]).toEqual({ x: 5, y: 5, z: 10 });
      expect(absoluteCells[1]).toEqual({ x: 5, y: 5, z: 11 });
      expect(absoluteCells[2]).toEqual({ x: 5, y: 5, z: 12 });
      expect(absoluteCells[3]).toEqual({ x: 5, y: 5, z: 13 });
    });

    it('should handle different block positions', () => {
      const block = createBlock('L', { x: 2, y: 3, z: 4 });
      const absoluteCells = getAbsoluteCells(block);

      expect(absoluteCells.length).toBe(4);
      // L block cells are at relative positions
      expect(absoluteCells).toContainEqual({ x: 2, y: 3, z: 4 });
      expect(absoluteCells).toContainEqual({ x: 2, y: 3, z: 5 });
      expect(absoluteCells).toContainEqual({ x: 2, y: 3, z: 6 });
      expect(absoluteCells).toContainEqual({ x: 3, y: 3, z: 4 });
    });

    it('should handle O block with 8 cells', () => {
      const block = createBlock('O', { x: 3, y: 3, z: 5 });
      const absoluteCells = getAbsoluteCells(block);

      expect(absoluteCells.length).toBe(8);
    });

    it('should not mutate the original block', () => {
      const block = createBlock('I', { x: 5, y: 5, z: 10 });
      const originalPosition = { ...block.position };
      getAbsoluteCells(block);

      expect(block.position).toEqual(originalPosition);
    });
  });

  describe('isFieldOccupied', () => {
    let field: GameField;

    beforeEach(() => {
      field = createEmptyField();
    });

    it('should return false for empty cell', () => {
      const position: Position3D = { x: 5, y: 5, z: 10 };
      expect(isFieldOccupied(position, field)).toBe(false);
    });

    it('should return true for occupied cell', () => {
      const position: Position3D = { x: 5, y: 5, z: 10 };
      field[5][5][10] = true;
      expect(isFieldOccupied(position, field)).toBe(true);
    });

    it('should return false for out-of-bounds position', () => {
      const position: Position3D = { x: -1, y: 5, z: 10 };
      expect(isFieldOccupied(position, field)).toBe(false);
    });

    it('should return false for position beyond field bounds', () => {
      const position: Position3D = { x: 15, y: 5, z: 10 };
      expect(isFieldOccupied(position, field)).toBe(false);
    });
  });

  describe('checkCollision', () => {
    let field: GameField;

    beforeEach(() => {
      field = createEmptyField();
    });

    it('should return false when block is in empty field', () => {
      const block = createBlock('I', { x: 5, y: 5, z: 10 });
      expect(checkCollision(block, field)).toBe(false);
    });

    it('should return true when block is out of bounds (negative x)', () => {
      const block = createBlock('I', { x: -1, y: 5, z: 10 });
      expect(checkCollision(block, field)).toBe(true);
    });

    it('should return true when block is out of bounds (negative y)', () => {
      const block = createBlock('I', { x: 5, y: -1, z: 10 });
      expect(checkCollision(block, field)).toBe(true);
    });

    it('should return true when block is out of bounds (negative z)', () => {
      const block = createBlock('I', { x: 5, y: 5, z: -1 });
      expect(checkCollision(block, field)).toBe(true);
    });

    it('should return true when block is out of bounds (x too large)', () => {
      const block = createBlock('I', { x: 10, y: 5, z: 10 });
      expect(checkCollision(block, field)).toBe(true);
    });

    it('should return true when block is out of bounds (y too large)', () => {
      const block = createBlock('I', { x: 5, y: 10, z: 10 });
      expect(checkCollision(block, field)).toBe(true);
    });

    it('should return true when block is out of bounds (z too large)', () => {
      const block = createBlock('I', { x: 5, y: 5, z: 18 });
      // I block extends 3 cells up, so z=18 + 3 = 21, which exceeds FIELD_SIZE.Z (20)
      expect(checkCollision(block, field)).toBe(true);
    });

    it('should return true when block overlaps with occupied cell', () => {
      const block = createBlock('I', { x: 5, y: 5, z: 10 });
      field[5][5][11] = true; // Occupy one of the block's cells
      expect(checkCollision(block, field)).toBe(true);
    });

    it('should return false when block is adjacent to occupied cell', () => {
      const block = createBlock('I', { x: 5, y: 5, z: 10 });
      field[5][5][14] = true; // Just above the block
      expect(checkCollision(block, field)).toBe(false);
    });

    it('should check all cells of L-block', () => {
      const block = createBlock('L', { x: 5, y: 5, z: 10 });
      field[6][5][10] = true; // Occupy the L's foot
      expect(checkCollision(block, field)).toBe(true);
    });

    it('should check all cells of O-block', () => {
      const block = createBlock('O', { x: 5, y: 5, z: 10 });
      field[6][6][11] = true; // Occupy one corner of the cube
      expect(checkCollision(block, field)).toBe(true);
    });

    it('should handle block at bottom edge (z=0)', () => {
      const block = createBlock('I', { x: 5, y: 5, z: 0 });
      expect(checkCollision(block, field)).toBe(false);
    });

    it('should return true when block would go below z=0', () => {
      const block = createBlock('I', { x: 5, y: 5, z: -1 });
      expect(checkCollision(block, field)).toBe(true);
    });

    it('should handle block at edge of field (x=9)', () => {
      const block = createBlock('I', { x: 9, y: 5, z: 10 });
      expect(checkCollision(block, field)).toBe(false);
    });

    it('should handle block at edge of field (y=9)', () => {
      const block = createBlock('I', { x: 5, y: 9, z: 10 });
      expect(checkCollision(block, field)).toBe(false);
    });
  });
});
