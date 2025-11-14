import { BlockType } from '@/types/block';
import { Position3D } from '@/types/game';

export const FIELD_SIZE = {
  X: 10,
  Y: 10,
  Z: 20,
} as const;

export const GAME_CONFIG = {
  FALL_INTERVAL: 1000, // 1秒
  FAST_FALL_MULTIPLIER: 5,
} as const;

export const BLOCK_COLORS: Record<BlockType, string> = {
  I: '#00CED1', // シアン
  L: '#FFA500', // オレンジ
  T: '#9370DB', // 紫
  O: '#FFD700', // 黄色
  Z: '#DC143C', // 赤
};

export const SPAWN_POSITION: Position3D = {
  x: 5,
  y: 5,
  z: 16, // Changed from 18 to 16 to prevent I block (4 cells tall) from spawning out of bounds
} as const;

export const KEY_BINDINGS = {
  MOVE_LEFT: ['a', 'ArrowLeft'],
  MOVE_RIGHT: ['d', 'ArrowRight'],
  MOVE_FORWARD: ['w', 'ArrowUp'],
  MOVE_BACKWARD: ['s', 'ArrowDown'],
  ROTATE_Z_CW: ['e'],
  ROTATE_Z_CCW: ['q'],
  ROTATE_X_CW: ['f'],
  ROTATE_X_CCW: ['r'],
  ROTATE_Y_CW: ['g'],
  ROTATE_Y_CCW: ['t'],
  FAST_DROP: [' '],
  HARD_DROP: ['Enter', 'Shift'],
  PAUSE: ['p', 'Escape'],
  NEW_GAME: ['n'],
  CAMERA_RESET: ['c'],
} as const;
