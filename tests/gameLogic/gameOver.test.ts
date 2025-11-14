import { checkGameOver } from '@/lib/gameLogic/gameOver';
import { createBlock } from '@/lib/gameLogic/blockGenerator';
import { createEmptyField } from '@/lib/utils/fieldUtils';
import { SPAWN_POSITION } from '@/lib/utils/constants';

describe('game over detection', () => {
  describe('checkGameOver', () => {
    it('should return false when spawn position is clear', () => {
      const field = createEmptyField();
      const block = createBlock('I');

      expect(checkGameOver(block, field)).toBe(false);
    });

    it('should return true when block overlaps with occupied cell at spawn', () => {
      const field = createEmptyField();
      const block = createBlock('I');

      // Occupy one of the spawn cells for I block
      // I block at spawn has cells at (5,5,18), (5,5,19), (5,5,20) - but wait, 20 is out of bounds!
      // Let me check the spawn position again
      field[SPAWN_POSITION.x][SPAWN_POSITION.y][SPAWN_POSITION.z] = true;

      expect(checkGameOver(block, field)).toBe(true);
    });

    it('should return false when adjacent cells are occupied but spawn is clear', () => {
      const field = createEmptyField();
      const block = createBlock('I');

      // Occupy cells adjacent to spawn, but not at spawn position
      field[SPAWN_POSITION.x + 1][SPAWN_POSITION.y][SPAWN_POSITION.z] = true;
      field[SPAWN_POSITION.x][SPAWN_POSITION.y + 1][SPAWN_POSITION.z] = true;

      expect(checkGameOver(block, field)).toBe(false);
    });

    it('should check all cells of the block at spawn', () => {
      const field = createEmptyField();
      const block = createBlock('L');

      // L block has 4 cells, occupy one that would be part of the block
      // L shape at spawn would have cells at relative positions
      field[SPAWN_POSITION.x + 1][SPAWN_POSITION.y][SPAWN_POSITION.z] = true;

      expect(checkGameOver(block, field)).toBe(true);
    });

    it('should work with different block types - I block', () => {
      const field = createEmptyField();
      const block = createBlock('I');

      // Block one cell of I block (which extends vertically)
      field[SPAWN_POSITION.x][SPAWN_POSITION.y][SPAWN_POSITION.z + 1] = true;

      expect(checkGameOver(block, field)).toBe(true);
    });

    it('should work with different block types - O block', () => {
      const field = createEmptyField();
      const block = createBlock('O');

      // O block has 8 cells (2x2x2 cube), block one corner
      field[SPAWN_POSITION.x + 1][SPAWN_POSITION.y + 1][SPAWN_POSITION.z + 1] = true;

      expect(checkGameOver(block, field)).toBe(true);
    });

    it('should work with different block types - T block', () => {
      const field = createEmptyField();
      const block = createBlock('T');

      // T block, block one of its cells
      field[SPAWN_POSITION.x + 1][SPAWN_POSITION.y][SPAWN_POSITION.z] = true;

      expect(checkGameOver(block, field)).toBe(true);
    });

    it('should work with different block types - Z block', () => {
      const field = createEmptyField();
      const block = createBlock('Z');

      // Z block, block one of its cells
      field[SPAWN_POSITION.x + 2][SPAWN_POSITION.y][SPAWN_POSITION.z + 1] = true;

      expect(checkGameOver(block, field)).toBe(true);
    });

    it('should return true when field is full at spawn height', () => {
      const field = createEmptyField();
      const block = createBlock('I');

      // Fill the entire layer at spawn Z coordinate
      for (let x = 0; x < 10; x++) {
        for (let y = 0; y < 10; y++) {
          field[x][y][SPAWN_POSITION.z] = true;
        }
      }

      expect(checkGameOver(block, field)).toBe(true);
    });

    it('should return false when lower layers are full but spawn is clear', () => {
      const field = createEmptyField();
      const block = createBlock('I');

      // Fill layers below spawn
      for (let z = 0; z < SPAWN_POSITION.z; z++) {
        for (let x = 0; x < 10; x++) {
          for (let y = 0; y < 10; y++) {
            field[x][y][z] = true;
          }
        }
      }

      expect(checkGameOver(block, field)).toBe(false);
    });

    it('should detect game over with custom positioned block', () => {
      const field = createEmptyField();
      const customPosition = { x: 3, y: 4, z: 10 };
      const block = createBlock('I', customPosition);

      // Occupy cell at the custom position
      field[3][4][10] = true;

      expect(checkGameOver(block, field)).toBe(true);
    });

    it('should return false with custom positioned block in clear area', () => {
      const field = createEmptyField();
      const customPosition = { x: 3, y: 4, z: 10 };
      const block = createBlock('I', customPosition);

      // Occupy different area
      field[7][7][10] = true;

      expect(checkGameOver(block, field)).toBe(false);
    });

    it('should handle edge cases - block at field boundary', () => {
      const field = createEmptyField();
      const edgePosition = { x: 9, y: 9, z: 15 };
      const block = createBlock('I', edgePosition);

      expect(checkGameOver(block, field)).toBe(false);
    });

    it('should detect game over when block is partially out of bounds', () => {
      const field = createEmptyField();
      // Position where I block would extend beyond field
      const outOfBoundsPosition = { x: 5, y: 5, z: 17 };
      const block = createBlock('I', outOfBoundsPosition);
      // I block extends from z=17 to z=20, but field only goes to z=19

      expect(checkGameOver(block, field)).toBe(true);
    });
  });
});
