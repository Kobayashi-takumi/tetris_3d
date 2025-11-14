import { Position3D } from './game';

export type BlockType = 'I' | 'L' | 'T' | 'O' | 'Z';

export type Rotation3D = {
  x: number;
  y: number;
  z: number;
};

export type Block = {
  type: BlockType;
  position: Position3D;
  rotation: Rotation3D;
  cells: Position3D[];
};
