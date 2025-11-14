import { useGameLogic } from '@/hooks/useGameLogic';

describe('useGameLogic', () => {
  it('should be defined', () => {
    expect(useGameLogic).toBeDefined();
  });

  // Note: Full integration testing of keyboard controls requires DOM setup
  // and Jotai Provider. Individual movement and rotation functions are tested
  // in their respective test files (blockMovement.test.ts, etc.)
});
