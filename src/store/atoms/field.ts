import { atom } from 'jotai';
import { GameField } from '@/types';
import { FIELD_SIZE } from '@/lib/utils/constants';

const createEmptyField = (): GameField => {
  return Array.from({ length: FIELD_SIZE.X }, () =>
    Array.from({ length: FIELD_SIZE.Y }, () =>
      Array.from({ length: FIELD_SIZE.Z }, () => false)
    )
  );
};

export const fieldAtom = atom<GameField>(createEmptyField());
