import { useGameLoop } from '@/hooks/useGameLoop';

describe('useGameLoop', () => {
  it('should be defined', () => {
    expect(useGameLoop).toBeDefined();
  });

  // Note: Full integration testing of this hook requires a more complex setup
  // with Jotai Provider. The hook itself coordinates game timing and state updates.
  // Individual game logic functions (collision, line clear, etc.) are tested separately.
});
