import { atom } from 'jotai';
import { Statistics } from '@/types';

export const statisticsAtom = atom<Statistics>({
  linesCleared: 0,
  elapsedTime: 0,
});
