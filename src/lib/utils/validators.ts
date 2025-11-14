import { Position3D } from '@/types';
import { FIELD_SIZE } from './constants';

export function isInBounds(position: Position3D): boolean {
  return (
    position.x >= 0 &&
    position.x < FIELD_SIZE.X &&
    position.y >= 0 &&
    position.y < FIELD_SIZE.Y &&
    position.z >= 0 &&
    position.z < FIELD_SIZE.Z
  );
}

export function isValidBlockType(type: string): boolean {
  return ['I', 'L', 'T', 'O', 'Z'].includes(type);
}
