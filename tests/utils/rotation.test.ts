import { rotateAroundX, rotateAroundY, rotateAroundZ } from '@/lib/utils/rotation';
import { Position3D } from '@/types';

describe('rotation utilities', () => {
  describe('rotateAroundZ', () => {
    it('should rotate point 90 degrees clockwise around Z-axis', () => {
      const point: Position3D = { x: 1, y: 0, z: 0 };
      const rotated = rotateAroundZ(point, true);
      expect(rotated).toEqual({ x: 0, y: 1, z: 0 });
    });

    it('should rotate point 90 degrees counter-clockwise around Z-axis', () => {
      const point: Position3D = { x: 1, y: 0, z: 0 };
      const rotated = rotateAroundZ(point, false);
      expect(rotated).toEqual({ x: 0, y: -1, z: 0 });
    });

    it('should handle rotation at origin', () => {
      const point: Position3D = { x: 0, y: 0, z: 5 };
      const rotated = rotateAroundZ(point, true);
      expect(rotated).toEqual({ x: 0, y: 0, z: 5 });
    });

    it('should handle multiple consecutive rotations', () => {
      const point: Position3D = { x: 2, y: 0, z: 0 };
      let rotated = rotateAroundZ(point, true);
      rotated = rotateAroundZ(rotated, true);
      rotated = rotateAroundZ(rotated, true);
      rotated = rotateAroundZ(rotated, true);
      // 4 rotations of 90 degrees should return to original position
      expect(rotated).toEqual({ x: 2, y: 0, z: 0 });
    });

    it('should handle negative coordinates', () => {
      const point: Position3D = { x: -1, y: 2, z: 3 };
      const rotated = rotateAroundZ(point, true);
      expect(rotated).toEqual({ x: -2, y: -1, z: 3 });
    });
  });

  describe('rotateAroundY', () => {
    it('should rotate point 90 degrees clockwise around Y-axis', () => {
      const point: Position3D = { x: 1, y: 0, z: 0 };
      const rotated = rotateAroundY(point, true);
      expect(rotated).toEqual({ x: 0, y: 0, z: -1 });
    });

    it('should rotate point 90 degrees counter-clockwise around Y-axis', () => {
      const point: Position3D = { x: 1, y: 0, z: 0 };
      const rotated = rotateAroundY(point, false);
      expect(rotated).toEqual({ x: 0, y: 0, z: 1 });
    });

    it('should handle rotation at origin', () => {
      const point: Position3D = { x: 0, y: 5, z: 0 };
      const rotated = rotateAroundY(point, true);
      expect(rotated).toEqual({ x: 0, y: 5, z: 0 });
    });

    it('should handle multiple consecutive rotations', () => {
      const point: Position3D = { x: 3, y: 0, z: 0 };
      let rotated = rotateAroundY(point, true);
      rotated = rotateAroundY(rotated, true);
      rotated = rotateAroundY(rotated, true);
      rotated = rotateAroundY(rotated, true);
      // 4 rotations of 90 degrees should return to original position
      expect(rotated).toEqual({ x: 3, y: 0, z: 0 });
    });

    it('should handle points in XZ plane', () => {
      const point: Position3D = { x: 2, y: 1, z: 3 };
      const rotated = rotateAroundY(point, true);
      expect(rotated).toEqual({ x: 3, y: 1, z: -2 });
    });
  });

  describe('rotateAroundX', () => {
    it('should rotate point 90 degrees clockwise around X-axis', () => {
      const point: Position3D = { x: 0, y: 1, z: 0 };
      const rotated = rotateAroundX(point, true);
      expect(rotated).toEqual({ x: 0, y: 0, z: 1 });
    });

    it('should rotate point 90 degrees counter-clockwise around X-axis', () => {
      const point: Position3D = { x: 0, y: 1, z: 0 };
      const rotated = rotateAroundX(point, false);
      expect(rotated).toEqual({ x: 0, y: 0, z: -1 });
    });

    it('should handle rotation at origin', () => {
      const point: Position3D = { x: 5, y: 0, z: 0 };
      const rotated = rotateAroundX(point, true);
      expect(rotated).toEqual({ x: 5, y: 0, z: 0 });
    });

    it('should handle multiple consecutive rotations', () => {
      const point: Position3D = { x: 0, y: 2, z: 0 };
      let rotated = rotateAroundX(point, true);
      rotated = rotateAroundX(rotated, true);
      rotated = rotateAroundX(rotated, true);
      rotated = rotateAroundX(rotated, true);
      // 4 rotations of 90 degrees should return to original position
      expect(rotated).toEqual({ x: 0, y: 2, z: 0 });
    });

    it('should handle points in YZ plane', () => {
      const point: Position3D = { x: 1, y: 2, z: 3 };
      const rotated = rotateAroundX(point, true);
      expect(rotated).toEqual({ x: 1, y: -3, z: 2 });
    });
  });

  describe('floating point precision handling', () => {
    it('should use Math.round to avoid floating point errors', () => {
      // Test with a point that might cause floating point issues
      const point: Position3D = { x: 1, y: 1, z: 0 };
      const rotated = rotateAroundZ(point, true);
      // Should be exactly -1, not -0.9999999999...
      expect(rotated.x).toBe(-1);
      expect(rotated.y).toBe(1);
      expect(rotated.z).toBe(0);
    });
  });
});
