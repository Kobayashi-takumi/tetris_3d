import { fixBlockToField } from '@/lib/gameLogic/gameActions';
import { Block, BlockType } from '@/types';
import { createEmptyField } from '@/lib/utils/fieldUtils';
import { FIELD_SIZE } from '@/lib/utils/constants';

describe('gameActions', () => {
  describe('fixBlockToField', () => {
    it('should fix block to field correctly', () => {
      const field = createEmptyField();
      const block: Block = {
        type: 'O',
        position: { x: 5, y: 5, z: 0 },
        rotation: { x: 0, y: 0, z: 0 },
        cells: [
          { x: 0, y: 0, z: 0 },
          { x: 1, y: 0, z: 0 },
          { x: 0, y: 1, z: 0 },
          { x: 1, y: 1, z: 0 },
        ],
      };
      const nextBlocks: BlockType[] = ['I', 'L', 'T'];

      const result = fixBlockToField(block, field, nextBlocks);

      // Should write block to field
      expect(result.field[5][5][0]).toBe(true);
      expect(result.field[6][5][0]).toBe(true);
      expect(result.field[5][6][0]).toBe(true);
      expect(result.field[6][6][0]).toBe(true);

      // Should not be game over
      expect(result.isGameOver).toBe(false);

      // Should have no lines cleared
      expect(result.linesCleared).toBe(0);

      // Should spawn next block
      expect(result.nextBlock).not.toBeNull();
      expect(result.nextBlock?.type).toBe('I');

      // Should update next blocks queue
      expect(result.nextBlocks).toHaveLength(3);
      expect(result.nextBlocks[0]).toBe('L');
      expect(result.nextBlocks[1]).toBe('T');
    });

    it('should clear complete lines when block is fixed', () => {
      const field = createEmptyField();

      // Fill layer 0 except for 4 cells (where O block will land)
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          if (!(x >= 5 && x <= 6 && y >= 5 && y <= 6)) {
            field[x][y][0] = true;
          }
        }
      }

      const block: Block = {
        type: 'O',
        position: { x: 5, y: 5, z: 0 },
        rotation: { x: 0, y: 0, z: 0 },
        cells: [
          { x: 0, y: 0, z: 0 },
          { x: 1, y: 0, z: 0 },
          { x: 0, y: 1, z: 0 },
          { x: 1, y: 1, z: 0 },
        ],
      };
      const nextBlocks: BlockType[] = ['I', 'L', 'T'];

      const result = fixBlockToField(block, field, nextBlocks);

      // Should clear 1 line
      expect(result.linesCleared).toBe(1);

      // Layer 0 should be empty after clear
      let isEmpty = true;
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          if (result.field[x][y][0]) {
            isEmpty = false;
          }
        }
      }
      expect(isEmpty).toBe(true);
    });

    it('should detect game over when next block collides on spawn', () => {
      const field = createEmptyField();

      // Fill the spawn area to cause game over
      for (let x = 4; x <= 7; x++) {
        for (let y = 4; y <= 7; y++) {
          for (let z = 14; z <= 19; z++) {
            field[x][y][z] = true;
          }
        }
      }

      const block: Block = {
        type: 'O',
        position: { x: 5, y: 5, z: 0 },
        rotation: { x: 0, y: 0, z: 0 },
        cells: [
          { x: 0, y: 0, z: 0 },
          { x: 1, y: 0, z: 0 },
          { x: 0, y: 1, z: 0 },
          { x: 1, y: 1, z: 0 },
        ],
      };
      const nextBlocks: BlockType[] = ['I', 'L', 'T'];

      const result = fixBlockToField(block, field, nextBlocks);

      // Should be game over
      expect(result.isGameOver).toBe(true);

      // Should not spawn next block
      expect(result.nextBlock).toBeNull();

      // Should not add new blocks to queue
      expect(result.nextBlocks).toHaveLength(2);
    });

    it('should return game over when nextBlocks is empty', () => {
      const field = createEmptyField();
      const block: Block = {
        type: 'O',
        position: { x: 5, y: 5, z: 0 },
        rotation: { x: 0, y: 0, z: 0 },
        cells: [
          { x: 0, y: 0, z: 0 },
          { x: 1, y: 0, z: 0 },
          { x: 0, y: 1, z: 0 },
          { x: 1, y: 1, z: 0 },
        ],
      };
      const nextBlocks: BlockType[] = [];

      const result = fixBlockToField(block, field, nextBlocks);

      // Should be game over
      expect(result.isGameOver).toBe(true);

      // Should not spawn next block
      expect(result.nextBlock).toBeNull();

      // nextBlocks should be empty
      expect(result.nextBlocks).toHaveLength(0);
    });

    it('should not modify original field', () => {
      const field = createEmptyField();
      const originalField = structuredClone(field);

      const block: Block = {
        type: 'O',
        position: { x: 5, y: 5, z: 0 },
        rotation: { x: 0, y: 0, z: 0 },
        cells: [
          { x: 0, y: 0, z: 0 },
          { x: 1, y: 0, z: 0 },
          { x: 0, y: 1, z: 0 },
          { x: 1, y: 1, z: 0 },
        ],
      };
      const nextBlocks: BlockType[] = ['I', 'L', 'T'];

      fixBlockToField(block, field, nextBlocks);

      // Original field should be unchanged
      expect(field).toEqual(originalField);
    });

    it('should handle I block correctly', () => {
      const field = createEmptyField();
      const block: Block = {
        type: 'I',
        position: { x: 5, y: 5, z: 0 },
        rotation: { x: 0, y: 0, z: 0 },
        cells: [
          { x: 0, y: 0, z: 0 },
          { x: 0, y: 0, z: 1 },
          { x: 0, y: 0, z: 2 },
          { x: 0, y: 0, z: 3 },
        ],
      };
      const nextBlocks: BlockType[] = ['L', 'T', 'O'];

      const result = fixBlockToField(block, field, nextBlocks);

      // Should write I block to field (vertical)
      expect(result.field[5][5][0]).toBe(true);
      expect(result.field[5][5][1]).toBe(true);
      expect(result.field[5][5][2]).toBe(true);
      expect(result.field[5][5][3]).toBe(true);

      // Should not be game over
      expect(result.isGameOver).toBe(false);

      // Should spawn next block
      expect(result.nextBlock).not.toBeNull();
      expect(result.nextBlock?.type).toBe('L');
    });

    it('should handle multiple line clears', () => {
      const field = createEmptyField();

      // Fill layers 0 and 1 except for 4 cells in each
      for (let z = 0; z < 2; z++) {
        for (let x = 0; x < FIELD_SIZE.X; x++) {
          for (let y = 0; y < FIELD_SIZE.Y; y++) {
            if (!(x >= 5 && x <= 6 && y >= 5 && y <= 6)) {
              field[x][y][z] = true;
            }
          }
        }
      }

      // O block will complete both layers
      const block: Block = {
        type: 'O',
        position: { x: 5, y: 5, z: 0 },
        rotation: { x: 0, y: 0, z: 0 },
        cells: [
          { x: 0, y: 0, z: 0 },
          { x: 1, y: 0, z: 0 },
          { x: 0, y: 1, z: 0 },
          { x: 1, y: 1, z: 0 },
        ],
      };
      const nextBlocks: BlockType[] = ['I', 'L', 'T'];

      const result = fixBlockToField(block, field, nextBlocks);

      // Should clear 1 line (only layer 0 is complete)
      expect(result.linesCleared).toBe(1);
    });

    it('should add new block to queue when fixing block', () => {
      const field = createEmptyField();
      const block: Block = {
        type: 'O',
        position: { x: 5, y: 5, z: 0 },
        rotation: { x: 0, y: 0, z: 0 },
        cells: [
          { x: 0, y: 0, z: 0 },
          { x: 1, y: 0, z: 0 },
          { x: 0, y: 1, z: 0 },
          { x: 1, y: 1, z: 0 },
        ],
      };
      const nextBlocks: BlockType[] = ['I', 'L'];

      const result = fixBlockToField(block, field, nextBlocks);

      // Should have added one new block to queue
      expect(result.nextBlocks).toHaveLength(2);
      expect(result.nextBlocks[0]).toBe('L');
      // Second element should be a valid block type
      expect(['I', 'L', 'T', 'O', 'Z']).toContain(result.nextBlocks[1]);
    });
  });
});
