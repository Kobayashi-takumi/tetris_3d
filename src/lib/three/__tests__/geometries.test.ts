import * as THREE from 'three';
import { createCellGeometry } from '../geometries';

describe('geometries', () => {
  describe('createCellGeometry', () => {
    it('should create a BoxGeometry', () => {
      const geometry = createCellGeometry();
      expect(geometry).toBeInstanceOf(THREE.BoxGeometry);
    });

    it('should create a box with dimensions 0.9x0.9x0.9', () => {
      const geometry = createCellGeometry();
      const parameters = geometry.parameters;

      expect(parameters.width).toBe(0.9);
      expect(parameters.height).toBe(0.9);
      expect(parameters.depth).toBe(0.9);
    });

    it('should create a geometry that is slightly smaller than 1x1x1 to create gaps', () => {
      const geometry = createCellGeometry();
      const parameters = geometry.parameters;

      // Verify it's smaller than 1x1x1
      expect(parameters.width).toBeLessThan(1);
      expect(parameters.height).toBeLessThan(1);
      expect(parameters.depth).toBeLessThan(1);

      // Verify it's close to 1 (within 0.2 units)
      expect(parameters.width).toBeGreaterThan(0.8);
      expect(parameters.height).toBeGreaterThan(0.8);
      expect(parameters.depth).toBeGreaterThan(0.8);
    });

    it('should have a valid bounding box', () => {
      const geometry = createCellGeometry();
      geometry.computeBoundingBox();

      expect(geometry.boundingBox).not.toBeNull();
      expect(geometry.boundingBox?.max.x).toBeCloseTo(0.45);
      expect(geometry.boundingBox?.max.y).toBeCloseTo(0.45);
      expect(geometry.boundingBox?.max.z).toBeCloseTo(0.45);
      expect(geometry.boundingBox?.min.x).toBeCloseTo(-0.45);
      expect(geometry.boundingBox?.min.y).toBeCloseTo(-0.45);
      expect(geometry.boundingBox?.min.z).toBeCloseTo(-0.45);
    });
  });
});
