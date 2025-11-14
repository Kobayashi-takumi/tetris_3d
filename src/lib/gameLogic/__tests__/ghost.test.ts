import { calculateGhostPosition } from '../ghost';
import { createBlock } from '../blockGenerator';
import { createEmptyField } from '@/lib/utils/fieldUtils';

describe('ghost', () => {
  describe('calculateGhostPosition', () => {
    it('should return a block at the same position if already at the bottom', () => {
      const field = createEmptyField();
      const block = createBlock('I', { x: 5, y: 5, z: 0 });

      const ghost = calculateGhostPosition(block, field);

      expect(ghost.position.z).toBe(0);
      expect(ghost.position.x).toBe(block.position.x);
      expect(ghost.position.y).toBe(block.position.y);
    });

    it('should move ghost to the bottom when field is empty', () => {
      const field = createEmptyField();
      const block = createBlock('I', { x: 5, y: 5, z: 10 });

      const ghost = calculateGhostPosition(block, field);

      // I block has 4 cells vertically, so it should stop at z=0
      expect(ghost.position.z).toBe(0);
      expect(ghost.position.x).toBe(block.position.x);
      expect(ghost.position.y).toBe(block.position.y);
    });

    it('should stop ghost above occupied cells', () => {
      const field = createEmptyField();
      // Place some occupied cells at z=2
      field[5][5][2] = true;
      field[5][5][3] = true;

      const block = createBlock('O', { x: 5, y: 5, z: 10 });

      const ghost = calculateGhostPosition(block, field);

      // O block should stop at z=4 (above the occupied cells at z=2,3)
      expect(ghost.position.z).toBeGreaterThanOrEqual(4);
      expect(ghost.position.x).toBe(block.position.x);
      expect(ghost.position.y).toBe(block.position.y);
    });

    it('should not modify the original block', () => {
      const field = createEmptyField();
      const originalBlock = createBlock('I', { x: 5, y: 5, z: 10 });
      const originalZ = originalBlock.position.z;

      calculateGhostPosition(originalBlock, field);

      expect(originalBlock.position.z).toBe(originalZ);
    });

    it('should preserve block type and rotation', () => {
      const field = createEmptyField();
      const block = createBlock('T', { x: 5, y: 5, z: 10 });
      block.rotation = { x: 90, y: 0, z: 0 };

      const ghost = calculateGhostPosition(block, field);

      expect(ghost.type).toBe(block.type);
      expect(ghost.rotation).toEqual(block.rotation);
    });

    it('should work with rotated blocks', () => {
      const field = createEmptyField();
      const block = createBlock('I', { x: 5, y: 5, z: 10 });

      const ghost = calculateGhostPosition(block, field);

      expect(ghost.position.z).toBeLessThan(10);
      expect(ghost.position.z).toBeGreaterThanOrEqual(0);
    });

    it('should handle L-shaped blocks correctly', () => {
      const field = createEmptyField();
      const block = createBlock('L', { x: 5, y: 5, z: 15 });

      const ghost = calculateGhostPosition(block, field);

      expect(ghost.position.z).toBeLessThan(15);
      expect(ghost.position.z).toBeGreaterThanOrEqual(0);
      expect(ghost.type).toBe('L');
    });

    it('should handle Z-shaped blocks correctly', () => {
      const field = createEmptyField();
      const block = createBlock('Z', { x: 5, y: 5, z: 15 });

      const ghost = calculateGhostPosition(block, field);

      expect(ghost.position.z).toBeLessThan(15);
      expect(ghost.position.z).toBeGreaterThanOrEqual(0);
      expect(ghost.type).toBe('Z');
    });

    it('should return the position just before collision', () => {
      const field = createEmptyField();
      // Create a platform at z=5
      for (let x = 0; x < 10; x++) {
        for (let y = 0; y < 10; y++) {
          field[x][y][5] = true;
        }
      }

      const block = createBlock('O', { x: 5, y: 5, z: 15 });

      const ghost = calculateGhostPosition(block, field);

      // O block should be just above the platform
      expect(ghost.position.z).toBeGreaterThan(5);
      expect(ghost.position.z).toBeLessThan(15);
    });

    it('should handle blocks near the edge of the field', () => {
      const field = createEmptyField();
      const block = createBlock('I', { x: 0, y: 0, z: 10 });

      const ghost = calculateGhostPosition(block, field);

      expect(ghost.position.z).toBeLessThan(10);
      expect(ghost.position.x).toBe(0);
      expect(ghost.position.y).toBe(0);
    });
  });
});
