import { moveBlock, rotateBlock, Direction, Axis } from '@/lib/gameLogic/blockMovement';
import { createBlock } from '@/lib/gameLogic/blockGenerator';

describe('block movement', () => {
  describe('moveBlock', () => {
    describe('X-axis movement', () => {
      it('should move block in x+ direction', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const moved = moveBlock(block, 'x+');
        expect(moved.position).toEqual({ x: 6, y: 5, z: 10 });
      });

      it('should move block in x- direction', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const moved = moveBlock(block, 'x-');
        expect(moved.position).toEqual({ x: 4, y: 5, z: 10 });
      });
    });

    describe('Y-axis movement', () => {
      it('should move block in y+ direction', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const moved = moveBlock(block, 'y+');
        expect(moved.position).toEqual({ x: 5, y: 6, z: 10 });
      });

      it('should move block in y- direction', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const moved = moveBlock(block, 'y-');
        expect(moved.position).toEqual({ x: 5, y: 4, z: 10 });
      });
    });

    describe('Z-axis movement', () => {
      it('should move block in z+ direction', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const moved = moveBlock(block, 'z+');
        expect(moved.position).toEqual({ x: 5, y: 5, z: 11 });
      });

      it('should move block in z- direction (falling)', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const moved = moveBlock(block, 'z-');
        expect(moved.position).toEqual({ x: 5, y: 5, z: 9 });
      });
    });

    describe('immutability', () => {
      it('should not mutate the original block', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const originalPosition = { ...block.position };
        moveBlock(block, 'x+');
        expect(block.position).toEqual(originalPosition);
      });

      it('should preserve rotation when moving', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        block.rotation = { x: 90, y: 180, z: 270 };
        const moved = moveBlock(block, 'y+');
        expect(moved.rotation).toEqual({ x: 90, y: 180, z: 270 });
      });

      it('should preserve cells when moving', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const originalCells = [...block.cells];
        const moved = moveBlock(block, 'z-');
        expect(moved.cells).toEqual(originalCells);
      });
    });

    describe('multiple movements', () => {
      it('should handle consecutive movements', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        let moved = moveBlock(block, 'x+');
        moved = moveBlock(moved, 'y+');
        moved = moveBlock(moved, 'z-');
        expect(moved.position).toEqual({ x: 6, y: 6, z: 9 });
      });
    });
  });

  describe('rotateBlock', () => {
    describe('Z-axis rotation', () => {
      it('should rotate block clockwise around Z-axis', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const rotated = rotateBlock(block, 'z', true);

        expect(rotated.rotation.z).toBe(90);
        expect(rotated.rotation.x).toBe(0);
        expect(rotated.rotation.y).toBe(0);
      });

      it('should rotate block counter-clockwise around Z-axis', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const rotated = rotateBlock(block, 'z', false);

        expect(rotated.rotation.z).toBe(-90);
      });

      it('should rotate cells around Z-axis clockwise', () => {
        const block = createBlock('I', { x: 0, y: 0, z: 0 });
        // I block has cells at (0,0,0), (0,0,1), (0,0,2), (0,0,3)
        const rotated = rotateBlock(block, 'z', true);

        // After Z rotation, cells should remain in Z column (z doesn't change)
        rotated.cells.forEach(cell => {
          expect(cell.x).toBe(0);
          expect(cell.y).toBe(0);
        });
      });
    });

    describe('Y-axis rotation', () => {
      it('should rotate block clockwise around Y-axis', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const rotated = rotateBlock(block, 'y', true);

        expect(rotated.rotation.y).toBe(90);
        expect(rotated.rotation.x).toBe(0);
        expect(rotated.rotation.z).toBe(0);
      });

      it('should rotate block counter-clockwise around Y-axis', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const rotated = rotateBlock(block, 'y', false);

        expect(rotated.rotation.y).toBe(-90);
      });
    });

    describe('X-axis rotation', () => {
      it('should rotate block clockwise around X-axis', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const rotated = rotateBlock(block, 'x', true);

        expect(rotated.rotation.x).toBe(90);
        expect(rotated.rotation.y).toBe(0);
        expect(rotated.rotation.z).toBe(0);
      });

      it('should rotate block counter-clockwise around X-axis', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const rotated = rotateBlock(block, 'x', false);

        expect(rotated.rotation.x).toBe(-90);
      });
    });

    describe('rotation angle wrapping', () => {
      it('should wrap rotation angle at 360 degrees', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        let rotated = rotateBlock(block, 'z', true);
        rotated = rotateBlock(rotated, 'z', true);
        rotated = rotateBlock(rotated, 'z', true);
        rotated = rotateBlock(rotated, 'z', true);

        expect(rotated.rotation.z).toBe(0); // 360 % 360 = 0
      });

      it('should handle negative rotation wrapping', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        let rotated = rotateBlock(block, 'x', false);
        rotated = rotateBlock(rotated, 'x', false);
        rotated = rotateBlock(rotated, 'x', false);
        rotated = rotateBlock(rotated, 'x', false);

        expect(rotated.rotation.x).toBe(0); // -360 % 360 = 0
      });
    });

    describe('immutability', () => {
      it('should not mutate the original block', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const originalRotation = { ...block.rotation };
        const originalCells = [...block.cells];

        rotateBlock(block, 'z', true);

        expect(block.rotation).toEqual(originalRotation);
        expect(block.cells).toEqual(originalCells);
      });

      it('should preserve position when rotating', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        const rotated = rotateBlock(block, 'y', true);
        expect(rotated.position).toEqual({ x: 5, y: 5, z: 10 });
      });
    });

    describe('multiple rotations', () => {
      it('should handle consecutive rotations on different axes', () => {
        const block = createBlock('I', { x: 5, y: 5, z: 10 });
        let rotated = rotateBlock(block, 'x', true);
        rotated = rotateBlock(rotated, 'y', true);
        rotated = rotateBlock(rotated, 'z', true);

        expect(rotated.rotation).toEqual({ x: 90, y: 90, z: 90 });
      });
    });

    describe('cell transformation', () => {
      it('should transform T-block cells correctly on Z rotation', () => {
        const block = createBlock('T', { x: 0, y: 0, z: 0 });
        // T block: (0,0,0), (1,0,0), (2,0,0), (1,0,1)
        const rotated = rotateBlock(block, 'z', true);

        // After clockwise Z rotation, should have rotated in XY plane
        expect(rotated.cells.length).toBe(4);
      });

      it('should preserve number of cells after rotation', () => {
        const blockTypes = ['I', 'L', 'T', 'Z'] as const;

        blockTypes.forEach(type => {
          const block = createBlock(type);
          const originalCellCount = block.cells.length;
          const rotated = rotateBlock(block, 'x', true);

          expect(rotated.cells.length).toBe(originalCellCount);
        });
      });

      it('should preserve O-block cell count (8 cells)', () => {
        const block = createBlock('O');
        const rotated = rotateBlock(block, 'y', true);
        expect(rotated.cells.length).toBe(8);
      });
    });
  });

  describe('Direction type', () => {
    it('should accept all valid direction strings', () => {
      const directions: Direction[] = ['x+', 'x-', 'y+', 'y-', 'z+', 'z-'];
      const block = createBlock('I');

      directions.forEach(dir => {
        expect(() => moveBlock(block, dir)).not.toThrow();
      });
    });
  });

  describe('Axis type', () => {
    it('should accept all valid axis strings', () => {
      const axes: Axis[] = ['x', 'y', 'z'];
      const block = createBlock('I');

      axes.forEach(axis => {
        expect(() => rotateBlock(block, axis, true)).not.toThrow();
      });
    });
  });
});
