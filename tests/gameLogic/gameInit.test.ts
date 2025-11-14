import { initializeGame } from '@/lib/gameLogic/gameInit';
import { FIELD_SIZE } from '@/lib/utils/constants';

describe('gameInit', () => {
  describe('initializeGame', () => {
    it('should initialize game with empty field', () => {
      const gameState = initializeGame();

      // Verify field dimensions
      expect(gameState.field).toHaveLength(FIELD_SIZE.X);
      expect(gameState.field[0]).toHaveLength(FIELD_SIZE.Y);
      expect(gameState.field[0][0]).toHaveLength(FIELD_SIZE.Z);

      // Verify all cells are empty
      let allEmpty = true;
      for (let x = 0; x < FIELD_SIZE.X; x++) {
        for (let y = 0; y < FIELD_SIZE.Y; y++) {
          for (let z = 0; z < FIELD_SIZE.Z; z++) {
            if (gameState.field[x][y][z]) {
              allEmpty = false;
            }
          }
        }
      }
      expect(allEmpty).toBe(true);
    });

    it('should initialize with a current block', () => {
      const gameState = initializeGame();

      expect(gameState.currentBlock).not.toBeNull();
      expect(gameState.currentBlock?.type).toBeDefined();
      expect(gameState.currentBlock?.position).toBeDefined();
      expect(gameState.currentBlock?.rotation).toEqual({ x: 0, y: 0, z: 0 });
      expect(gameState.currentBlock?.cells).toBeDefined();
    });

    it('should generate 3 next blocks', () => {
      const gameState = initializeGame();

      expect(gameState.nextBlocks).toHaveLength(3);
      gameState.nextBlocks.forEach((blockType) => {
        expect(['I', 'L', 'T', 'O', 'Z']).toContain(blockType);
      });
    });

    it('should initialize statistics with zero values', () => {
      const gameState = initializeGame();

      expect(gameState.statistics).toEqual({
        linesCleared: 0,
        elapsedTime: 0,
      });
    });

    it('should set status to idle', () => {
      const gameState = initializeGame();

      expect(gameState.status).toBe('idle');
    });

    it('should generate different blocks on multiple calls', () => {
      const state1 = initializeGame();
      const state2 = initializeGame();
      const state3 = initializeGame();

      // At least one should be different (statistically very likely with 5 block types)
      const allSame =
        JSON.stringify(state1.nextBlocks) === JSON.stringify(state2.nextBlocks) &&
        JSON.stringify(state2.nextBlocks) === JSON.stringify(state3.nextBlocks);

      expect(allSame).toBe(false);
    });
  });
});
