import { GameField } from '@/types';
import { FIELD_SIZE } from './constants';

/**
 * Creates an empty game field with all cells set to false
 * @returns A new empty GameField
 */
export function createEmptyField(): GameField {
  const field: GameField = [];
  for (let x = 0; x < FIELD_SIZE.X; x++) {
    field[x] = [];
    for (let y = 0; y < FIELD_SIZE.Y; y++) {
      field[x][y] = [];
      for (let z = 0; z < FIELD_SIZE.Z; z++) {
        field[x][y][z] = false;
      }
    }
  }
  return field;
}
