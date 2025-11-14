import {
  isLayerComplete,
  findCompleteLayers,
  clearLayer,
  dropBlocksAbove,
  clearLines,
} from '@/lib/gameLogic/lineClear';
import { createEmptyField } from '@/lib/utils/fieldUtils';
import { FIELD_SIZE } from '@/lib/utils/constants';

describe('line clear logic', () => {
  describe('isLayerComplete', () => {
    it('should return true when layer is completely filled', () => {
      const field = createEmptyField();

      // Fill layer at z=5 completely
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          field[x][y][5] = true;
        }
      }

      expect(isLayerComplete(field, 5)).toBe(true);
    });

    it('should return false when layer is completely empty', () => {
      const field = createEmptyField();
      expect(isLayerComplete(field, 5)).toBe(false);
    });

    it('should return false when layer has one empty cell', () => {
      const field = createEmptyField();

      // Fill all but one cell
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          field[x][y][5] = true;
        }
      }
      field[3][3][5] = false; // Leave one cell empty

      expect(isLayerComplete(field, 5)).toBe(false);
    });

    it('should return false when layer is partially filled', () => {
      const field = createEmptyField();

      // Fill half the layer
      for (let x = 0; x < FIELD_SIZE.X / 2; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          field[x][y][3] = true;
        }
      }

      expect(isLayerComplete(field, 3)).toBe(false);
    });

    it('should check different layers independently', () => {
      const field = createEmptyField();

      // Fill layer 0 completely
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          field[x][y][0] = true;
        }
      }

      expect(isLayerComplete(field, 0)).toBe(true);
      expect(isLayerComplete(field, 1)).toBe(false);
      expect(isLayerComplete(field, 2)).toBe(false);
    });
  });

  describe('findCompleteLayers', () => {
    it('should return empty array when no layers are complete', () => {
      const field = createEmptyField();
      expect(findCompleteLayers(field)).toEqual([]);
    });

    it('should find single complete layer', () => {
      const field = createEmptyField();

      // Fill layer 5
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          field[x][y][5] = true;
        }
      }

      expect(findCompleteLayers(field)).toEqual([5]);
    });

    it('should find multiple complete layers', () => {
      const field = createEmptyField();

      // Fill layers 2, 5, and 7
      [2, 5, 7].forEach(z => {
        for (let x = 0; x < FIELD_SIZE.X; x++) {
          for (let y = 0; y < FIELD_SIZE.Y; y++) {
            field[x][y][z] = true;
          }
        }
      });

      const completeLayers = findCompleteLayers(field);
      expect(completeLayers).toHaveLength(3);
      expect(completeLayers).toContain(2);
      expect(completeLayers).toContain(5);
      expect(completeLayers).toContain(7);
    });

    it('should find consecutive complete layers', () => {
      const field = createEmptyField();

      // Fill layers 0, 1, 2
      for (let z = 0; z < 3; z++) {
        for (let x = 0; x < FIELD_SIZE.X; x++) {
          for (let y = 0; y < FIELD_SIZE.Y; y++) {
            field[x][y][z] = true;
          }
        }
      }

      const completeLayers = findCompleteLayers(field);
      expect(completeLayers).toEqual([0, 1, 2]);
    });
  });

  describe('clearLayer', () => {
    it('should clear all cells in specified layer', () => {
      const field = createEmptyField();

      // Fill layer 3
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          field[x][y][3] = true;
        }
      }

      const clearedField = clearLayer(field, 3);

      // Check layer 3 is empty
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          expect(clearedField[x][y][3]).toBe(false);
        }
      }
    });

    it('should not modify original field', () => {
      const field = createEmptyField();

      // Fill layer 3
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          field[x][y][3] = true;
        }
      }

      clearLayer(field, 3);

      // Original field should still have layer 3 filled
      expect(field[0][0][3]).toBe(true);
    });

    it('should not affect other layers', () => {
      const field = createEmptyField();

      // Fill layers 2, 3, 4
      for (let z = 2; z <= 4; z++) {
        for (let x = 0; x < FIELD_SIZE.X; x++) {
          for (let y = 0; y < FIELD_SIZE.Y; y++) {
            field[x][y][z] = true;
          }
        }
      }

      const clearedField = clearLayer(field, 3);

      // Check layer 2 and 4 are still filled
      expect(clearedField[0][0][2]).toBe(true);
      expect(clearedField[0][0][4]).toBe(true);
    });
  });

  describe('dropBlocksAbove', () => {
    it('should drop blocks from layer above cleared layer', () => {
      const field = createEmptyField();

      // Place blocks at z=5 and z=6
      field[3][3][5] = true;
      field[4][4][6] = true;

      // Clear layer 4 (blocks at 5 and 6 should drop)
      const droppedField = dropBlocksAbove(field, 4);

      // Blocks should be one layer lower
      expect(droppedField[3][3][4]).toBe(true);
      expect(droppedField[4][4][5]).toBe(true);

      // Original positions should be empty
      expect(droppedField[3][3][5]).toBe(false);
      expect(droppedField[4][4][6]).toBe(false);
    });

    it('should drop all layers above cleared layer', () => {
      const field = createEmptyField();

      // Create a tower from z=2 to z=10
      for (let z = 2; z <= 10; z++) {
        field[5][5][z] = true;
      }

      // Clear layer 1 (all blocks should drop)
      const droppedField = dropBlocksAbove(field, 1);

      // Check blocks dropped by 1
      for (let z = 1; z <= 9; z++) {
        expect(droppedField[5][5][z]).toBe(true);
      }

      // Top should be empty now
      expect(droppedField[5][5][10]).toBe(false);
    });

    it('should handle dropping when clearing bottom layer', () => {
      const field = createEmptyField();

      // Place blocks at z=1, 2, 3
      field[2][2][1] = true;
      field[2][2][2] = true;
      field[2][2][3] = true;

      // Clear layer 0
      const droppedField = dropBlocksAbove(field, 0);

      // All blocks should drop by 1
      expect(droppedField[2][2][0]).toBe(true);
      expect(droppedField[2][2][1]).toBe(true);
      expect(droppedField[2][2][2]).toBe(true);
      expect(droppedField[2][2][3]).toBe(false);
    });

    it('should not modify original field', () => {
      const field = createEmptyField();
      field[3][3][5] = true;

      dropBlocksAbove(field, 4);

      // Original field unchanged
      expect(field[3][3][5]).toBe(true);
      expect(field[3][3][4]).toBe(false);
    });

    it('should handle multiple blocks at same height', () => {
      const field = createEmptyField();

      // Place multiple blocks at z=5
      field[1][1][5] = true;
      field[2][2][5] = true;
      field[3][3][5] = true;

      const droppedField = dropBlocksAbove(field, 4);

      // All blocks should drop together
      expect(droppedField[1][1][4]).toBe(true);
      expect(droppedField[2][2][4]).toBe(true);
      expect(droppedField[3][3][4]).toBe(true);
    });
  });

  describe('clearLines', () => {
    it('should return unchanged field when no complete layers', () => {
      const field = createEmptyField();
      const result = clearLines(field);

      expect(result.linesCleared).toBe(0);
      expect(result.field).toEqual(field);
    });

    it('should clear single complete layer', () => {
      const field = createEmptyField();

      // Fill layer 5
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          field[x][y][5] = true;
        }
      }

      const result = clearLines(field);

      expect(result.linesCleared).toBe(1);

      // Layer 5 should be empty after clear and drop
      let isEmpty = true;
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          if (result.field[x][y][5]) {
            isEmpty = false;
          }
        }
      }
      expect(isEmpty).toBe(true);
    });

    it('should clear multiple layers and return correct count', () => {
      const field = createEmptyField();

      // Fill layers 2, 5, 7
      [2, 5, 7].forEach(z => {
        for (let x = 0; x < FIELD_SIZE.X; x++) {
          for (let y = 0; y < FIELD_SIZE.Y; y++) {
            field[x][y][z] = true;
          }
        }
      });

      const result = clearLines(field);

      expect(result.linesCleared).toBe(3);
    });

    it('should drop blocks above cleared layer', () => {
      const field = createEmptyField();

      // Fill layer 0 (will be cleared)
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          field[x][y][0] = true;
        }
      }

      // Place a block at z=2
      field[5][5][2] = true;

      const result = clearLines(field);

      expect(result.linesCleared).toBe(1);

      // Block at z=2 should drop to z=1
      expect(result.field[5][5][1]).toBe(true);
      expect(result.field[5][5][2]).toBe(false);
    });

    it('should handle consecutive complete layers correctly', () => {
      const field = createEmptyField();

      // Fill layers 0, 1, 2 completely
      for (let z = 0; z < 3; z++) {
        for (let x = 0; x < FIELD_SIZE.X; x++) {
          for (let y = 0; y < FIELD_SIZE.Y; y++) {
            field[x][y][z] = true;
          }
        }
      }

      // Place a block at z=5
      field[5][5][5] = true;

      const result = clearLines(field);

      expect(result.linesCleared).toBe(3);

      // Block at z=5 should drop to z=2
      expect(result.field[5][5][2]).toBe(true);
      expect(result.field[5][5][5]).toBe(false);
    });

    it('should not modify original field', () => {
      const field = createEmptyField();

      // Fill layer 0
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          field[x][y][0] = true;
        }
      }

      clearLines(field);

      // Original field should be unchanged
      expect(field[0][0][0]).toBe(true);
    });

    it('should handle complex scenario with gaps', () => {
      const field = createEmptyField();

      // Fill layer 0 (will clear)
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          field[x][y][0] = true;
        }
      }

      // Partial layer at z=1
      field[3][3][1] = true;

      // Fill layer 2 (will clear)
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          field[x][y][2] = true;
        }
      }

      // Block at z=4
      field[7][7][4] = true;

      const result = clearLines(field);

      expect(result.linesCleared).toBe(2);

      // Block that was at z=1 should drop to z=0
      expect(result.field[3][3][0]).toBe(true);

      // Block that was at z=4 should drop to z=2
      expect(result.field[7][7][2]).toBe(true);
    });
  });
});
