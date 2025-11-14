import { Block, BlockType } from './block';
import { GameField } from './field';

export type Position3D = {
  x: number;
  y: number;
  z: number;
};

export type GameStatus = 'idle' | 'playing' | 'paused' | 'gameover';

export type Statistics = {
  linesCleared: number;
  elapsedTime: number;
};

export type GameState = {
  status: GameStatus;
  field: GameField;
  currentBlock: Block | null;
  nextBlocks: BlockType[];
  statistics: Statistics;
};
